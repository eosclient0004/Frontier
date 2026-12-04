/*============================================================================================================================================
                                                  EDITORVIEWPORTSIMULATIONVALIDATION.CPP
============================================================================================================================================*/
// 🧩 Regression coverage for editor viewport Simulate / Play startup, dynamic scene physics, and the default ControlVehicle.

#include "Engine/Components/Panes/OutlinerPanel.h"
#include "Engine/GeometricRaster/GlobalIllumination/ShowcaseGalleryScene.h"
#include "Engine/Lifecycle/EditorLifecycle.h"
#include "Engine/SimulationSpace/EditorSimulationAdapter.h"

#include <cmath>
#include <cstdint>
#include <cstdio>
#include <filesystem>
#include <string_view>
#include <utility>

namespace
{

using namespace Frontier;
using namespace Frontier::GeometricRaster;
using namespace Frontier::Mathematics;
using namespace Frontier::SimulationSpace;
using namespace Frontier::SimulationSpace::PhysicsSpace;

int gPassed = 0;
int gFailed = 0;

void CheckCondition(bool Condition, const char* Label, const char* Detail = "")
{
    if (Condition)
    {
        ++gPassed;
        std::printf("  [PASS] %s %s\n", Label, Detail);
    }
    else
    {
        ++gFailed;
        std::printf("  [FAIL] %s %s\n", Label, Detail);
    }
}

[[nodiscard]] uint32_t FindClusterByTitle(const ShowcaseWorldSceneBundle& Bundle, std::string_view Title)
{
    for (const ShowcaseWorldAssetEntry& Object : Bundle.Objects)
    {
        if (Object.Title == Title && Object.ClusterInstanceIndex < Bundle.Scene.ClusterInstances.size())
        {
            return Object.ClusterInstanceIndex;
        }
    }
    return UINT32_MAX;
}

} // namespace

int main()
{
    const std::filesystem::path RepoRoot(FRONTIER_REPO_ROOT_DIR);
    std::printf("=== EditorViewportSimulationValidation ===\n");

    {
        Lifecycle::EditorLifecycle GeometryOnlyEditor {};
        std::string StartError = "stale error";
        const bool StartAccepted = GeometryOnlyEditor.BeginWorldSimulationPlay(&StartError);
        CheckCondition(
            StartAccepted && StartError.empty() &&
                GeometryOnlyEditor.InspectWorldSimulation().QueryStatus() == PreviewRunStatus::Idle,
            "Geometry-only viewport start succeeds without a component simulation scene");
    }

    // Simulate: verify toolbar activation advances an Inspector-enabled dynamic scene object.
    {
        ShowcaseWorldSceneBundle Bundle {};
        BuildVehicleClearSkyDefaultScene(Bundle, 320u, 180u);
        const uint32_t VehicleCluster = FindClusterByTitle(Bundle, "ControlVehicle");
        CheckCondition(VehicleCluster < Bundle.Scene.ClusterInstances.size(),
                       "Default startup world exposes its ControlVehicle scene cluster");

        if (VehicleCluster < Bundle.Scene.ClusterInstances.size())
        {
            OutlinerPanel Outliner {};
            RegisterShowcaseGalleryInOutliner(Outliner, Bundle);

            const Axis3D InitialProbePosition { -7.0f, 4.0f, 2.5f };
            RigidClusterInstance ProbeInstance = Bundle.Scene.ClusterInstances[VehicleCluster];
            ProbeInstance.WorldTranslation     = InitialProbePosition;
            ProbeInstance.PreviousTranslation  = InitialProbePosition;
            ProbeInstance.RotationXDegrees     = 0.0f;
            ProbeInstance.RotationYDegrees     = 0.0f;
            ProbeInstance.RotationZDegrees     = 0.0f;
            ProbeInstance.UniformScale         = 0.15f;
            ProbeInstance.NonUniformScale      = { 1.0f, 1.0f, 1.0f };
            const uint32_t ProbeCluster = static_cast<uint32_t>(Bundle.Scene.ClusterInstances.size());
            Bundle.Scene.ClusterInstances.push_back(ProbeInstance);

            OutlinerRecordEntry ProbeRecord {};
            ProbeRecord.Category                    = ConstructSlotCategory::GeometryVolume;
            ProbeRecord.Title                       = "Viewport Dynamic Probe";
            ProbeRecord.PositionX                   = InitialProbePosition.X;
            ProbeRecord.PositionY                   = InitialProbePosition.Y;
            ProbeRecord.PositionZ                   = InitialProbePosition.Z;
            ProbeRecord.ScaleX                      = 0.15f;
            ProbeRecord.ScaleY                      = 0.15f;
            ProbeRecord.ScaleZ                      = 0.15f;
            ProbeRecord.DynamicMotion               = true;
            ProbeRecord.BoundClusterInstanceOrdinal = ProbeCluster;
            const OutlinerSlotToken ProbeSlot = Outliner.ConstructDirectEntry(std::move(ProbeRecord));

            EditorSimulationAdapter Adapter {};
            WorldSimulationSession SimSession {};
            EditorSimulationToolbarState Toolbar {};
            Toolbar.PlayOrSimulateActive = true;
            Toolbar.DeltaSeconds         = 1.0 / 60.0;
            Toolbar.BoundWorldScene      = &Bundle.Scene;
            Toolbar.BoundOutliner        = &Outliner;
            Toolbar.RepositoryRootPath   = RepoRoot;
            (void)Adapter.SynchronizeToolbarControls(SimSession, Toolbar, []() { return true; });

            WorldPhysicsExchange& Exchange = Adapter.AccessWorldExchange();
            const uint32_t Steps = Exchange.StepDeterministicTicks(60u);
            (void)Exchange.SynchronizeVisualScene(
                Bundle.Scene,
                &Outliner,
                1.0 / 60.0,
                Bundle.EditorCamera.CameraOrigin);
            const auto Lease = Exchange.AcquireLatestReading();
            const float ProbeDrop = InitialProbePosition.Z - Bundle.Scene.ClusterInstances[ProbeCluster].WorldTranslation.Z;
            char Detail[144]{};
            std::snprintf(
                Detail,
                sizeof(Detail),
                "(PhysicsSteps=%llu, ProbeDrop=%.2f m)",
                static_cast<unsigned long long>(Lease.Valid() ? Lease->CompletedSteps : 0ull),
                ProbeDrop);
            CheckCondition(
                Exchange.QueryActive() && ProbeSlot.Valid() && Lease.Valid() &&
                    Steps >= 60u && Lease->CompletedSteps >= 60ull && ProbeDrop > 0.30f,
                "Viewport Simulate starts scene physics and moves an Inspector-enabled Dynamic object",
                Detail);
            Adapter.StopActiveSession(SimSession, &Bundle.Scene, &Outliner, true);
            CheckCondition(!Exchange.QueryActive(), "Viewport Simulate stops its physics exchange cleanly");
        }
    }

    // Play: verify the starter ControlVehicle is recognized and responds to viewport driver input.
    {
        ShowcaseWorldSceneBundle Bundle {};
        BuildVehicleClearSkyDefaultScene(Bundle, 320u, 180u);
        const uint32_t VehicleCluster = FindClusterByTitle(Bundle, "ControlVehicle");
        CheckCondition(VehicleCluster < Bundle.Scene.ClusterInstances.size(),
                       "Default startup world exposes its ControlVehicle cluster for Play");

        if (VehicleCluster < Bundle.Scene.ClusterInstances.size())
        {
            OutlinerPanel Outliner {};
            RegisterShowcaseGalleryInOutliner(Outliner, Bundle);
            const Axis3D SpawnPosition = Bundle.Scene.ClusterInstances[VehicleCluster].WorldTranslation;

            EditorSimulationAdapter Adapter {};
            WorldSimulationSession SimSession {};
            EditorSimulationToolbarState Toolbar {};
            Toolbar.PlayOrSimulateActive                  = true;
            Toolbar.DeltaSeconds                          = 1.0 / 60.0;
            Toolbar.BoundWorldScene                       = &Bundle.Scene;
            Toolbar.BoundOutliner                         = &Outliner;
            Toolbar.RepositoryRootPath                    = RepoRoot;
            Toolbar.EnableVehicleDriverInput              = true;
            Toolbar.VehicleDriverInput.Category           = VehicleDirectiveCategory::DriverInput;
            Toolbar.VehicleDriverInput.ThrottleNormalized = 1.0f;
            (void)Adapter.SynchronizeToolbarControls(SimSession, Toolbar, []() { return true; });

            WorldPhysicsExchange& Exchange = Adapter.AccessWorldExchange();
            const uint32_t Steps = Exchange.StepDeterministicTicks(180u);
            (void)Exchange.SynchronizeVisualScene(
                Bundle.Scene,
                &Outliner,
                1.0 / 60.0,
                Bundle.EditorCamera.CameraOrigin);
            const auto Lease = Exchange.AcquireLatestReading();
            float TravelMeters = 0.0f;
            if (Lease.Valid() && Lease->HeroVehicle.Active)
            {
                const Axis3D Chassis = Lease->HeroVehicle.ChassisPositionZUp;
                TravelMeters = std::hypot(Chassis.X - SpawnPosition.X, Chassis.Y - SpawnPosition.Y);
            }
            char Detail[160]{};
            std::snprintf(
                Detail,
                sizeof(Detail),
                "(HeroActive=%d, Speed=%.1f km/h, Travel=%.2f m)",
                (Lease.Valid() && Lease->HeroVehicle.Active) ? 1 : 0,
                Lease.Valid() ? Lease->HeroVehicle.SpeedKph : 0.0f,
                TravelMeters);
            CheckCondition(
                Exchange.QueryActive() && Lease.Valid() && Lease->HeroVehicle.Active &&
                    Steps >= 180u && Lease->CompletedSteps >= 180ull &&
                    Lease->HeroVehicle.SpeedKph > 1.0f && TravelMeters > 0.10f,
                "Viewport Play starts and drives the default ControlVehicle through WorldPhysicsExchange",
                Detail);
            Adapter.StopActiveSession(SimSession, &Bundle.Scene, &Outliner, true);
            CheckCondition(!Exchange.QueryActive(), "Viewport Play stops its physics exchange cleanly");
        }
    }

    std::printf("\n=== EditorViewportSimulationValidation Summary: Passed=%d Failed=%d ===\n", gPassed, gFailed);
    return (gFailed == 0) ? 0 : 1;
}
