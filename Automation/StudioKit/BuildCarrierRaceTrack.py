#======================================================================================================================
#                                                       BUILD CARRIER RACE TRACK
#======================================================================================================================
# 🧩 Standalone builder for the carrier race-circuit package (Parts/CarrierRaceTrack.py): authors the SolidArc
#    documents, validates them against the Sketcher decoder rules, tessellates to glb/obj and writes a manifest
#    — the same contract as BuildStudioKit.py, scoped to these seven parts so the package builds and previews
#    on its own. On the full Frontier branch, register CarrierRaceTrackBuilders in BuildStudioKit.KitCatalogue
#    instead and this driver is not needed; see Docs/CarrierRaceTrack/Integration.md.
#
#    python3 Automation/StudioKit/BuildCarrierRaceTrack.py [--only Name] [--skip-mesh]

import argparse
import collections
import json
import sys
import time
from pathlib import Path

ToolRoot = Path(__file__).resolve().parent
RepositoryRoot = ToolRoot.parents[1]
sys.path.insert(0, str(ToolRoot))

import MeshKit                                                                               # noqa: E402
from Materials import StudioFinishes                                                         # noqa: E402
from Parts.CarrierRaceTrack import CarrierRaceTrackBuilders                                  # noqa: E402
from ValidateSolidArc import ValidateDocument                                                # noqa: E402

DocumentRoot = RepositoryRoot / 'Content' / 'SolidArc' / 'StudioKit'
MeshRoot = RepositoryRoot / 'Content' / 'Geometry' / 'StudioKit'

GroundTolerance = 0.0005

KitCatalogue = [('Carrier Racing', Builder) for Builder in CarrierRaceTrackBuilders]


def FormatBounds(Low, High):
    return '%dx%dx%d' % tuple(round(High[Axis] - Low[Axis]) for Axis in range(3))


def SweptPoses(Kit):
    """Rest pose plus sampled poses of every clip, for the floor and extent checks."""
    Poses = [('rest', None, 0.0)]
    for Motion in Kit.Clips:
        Samples = 4
        for Step in range(Samples + 1):
            Poses.append(('%s@%.1fs' % (Motion.Name, Motion.Duration * Step / Samples),
                          Motion, Motion.Duration * Step / Samples))
    return Poses


def OpenSolids(Kit):
    """Name every solid of this part whose surface is not closed (same contract as BuildStudioKit)."""
    Faults = []
    for Record in Kit.Solids:
        Mesh = MeshKit.Mesh()
        Record.Tessellate(Mesh)
        Merge, Lookup = {}, {}
        for Index, Point in enumerate(Mesh.Positions):
            Merge[Index] = Lookup.setdefault(tuple(round(Value, 7) for Value in Point), Index)
        Edges = collections.Counter()
        for Face in Mesh.Triangles:
            Welded = [Merge[Index] for Index in Face]
            for Step in range(3):
                Edges[(Welded[Step], Welded[(Step + 1) % 3])] += 1
        if any(Edges[(Second, First)] != Count for (First, Second), Count in Edges.items()):
            Faults.append(getattr(Record, 'Caption', '?'))
    return Faults


def Main():
    Parser = argparse.ArgumentParser(description='Build the carrier race-circuit SolidArc package.')
    Parser.add_argument('--only', default='', help='build a single part by name')
    Parser.add_argument('--skip-mesh', action='store_true', help='author the .solidarc documents only')
    Parser.add_argument('--crease', type=float, default=42.0, help='smoothing crease angle in degrees')
    Options = Parser.parse_args()

    DocumentRoot.mkdir(parents=True, exist_ok=True)
    MeshRoot.mkdir(parents=True, exist_ok=True)

    Manifest = []
    FaultCount = 0
    Started = time.time()

    print('Carrier Race Track — SolidArc package (metres, Z up)')
    print('-' * 118)
    print('%-26s %-9s %7s %7s %9s %9s %-22s %s' % ('PART', 'DEPT', 'BODIES', 'PARAMS', 'TRIS', 'VERTS', 'BOUNDS', 'SOLIDARC'))
    print('-' * 118)

    for Department, Builder in KitCatalogue:
        Kit = Builder()
        if Options.only and Options.only.lower() not in Kit.Name.lower():
            continue

        Document = Kit.Author()
        DocumentPath = DocumentRoot / ('%s.solidarc' % Kit.Name)
        Document.Write(DocumentPath)

        Faults, Facts = ValidateDocument(DocumentPath)
        Faults.extend(Kit.CheckRig())
        FaultCount += len(Faults)

        Triangles = Vertices = 0
        Low = High = RestLow = RestHigh = (0.0, 0.0, 0.0)
        if not Options.skip_mesh:
            Mesh = Kit.Tessellate()
            Low, High = Mesh.Bounds()
            RestLow, RestHigh = Low, High
            for Label, Motion, Time in SweptPoses(Kit)[1:]:
                Posed = Kit.Tessellate(Motion, Time)
                Near, Far = Posed.Bounds()
                if Near[2] < Kit.Hover - GroundTolerance:
                    Faults.append('%s drives %.1f mm through the floor' % (Label, (Kit.Hover - Near[2]) * 1000.0))
                    FaultCount += 1
                Low = tuple(min(Low[Axis], Near[Axis]) for Axis in range(3))
                High = tuple(max(High[Axis], Far[Axis]) for Axis in range(3))
            if abs(Low[2] - Kit.Hover) > GroundTolerance:
                Faults.append('sits %+.1f mm off its floor — declared hover is %.0f mm'
                              % ((Low[2] - Kit.Hover) * 1000.0, Kit.Hover * 1000.0))
                FaultCount += 1
            Leaks = OpenSolids(Kit)
            if Leaks:
                Faults.append('%d solid(s) are not closed: %s' % (len(Leaks), ', '.join(Leaks[:4])))
                FaultCount += 1
            MeshKit.WriteBinaryGltf(Mesh, StudioFinishes, MeshRoot / ('%s.glb' % Kit.Name), Kit.Name,
                                    Options.crease, (Kit.Links, Kit.LinkMeshes()) if Kit.Links else None)
            Vertices, Triangles = MeshKit.WriteWavefront(
                Mesh, StudioFinishes, MeshRoot / ('%s.obj' % Kit.Name), MeshRoot / ('%s.mtl' % Kit.Name),
                Kit.Name, Options.crease)

        Verdict = 'ok' if not Faults else '%d FAULT(S)' % len(Faults)
        print('%-26s %-9s %7d %7d %9d %9d %-22s %s' % (
            Kit.Name, Department, Facts.get('Bodies', 0), Facts.get('Parameters', 0),
            Triangles, Vertices, FormatBounds(Low, High), Verdict))
        if Kit.Links:
            print('    rig: %d links, %d clip(s): %s' % (
                len(Kit.Links), len(Kit.Clips),
                ', '.join('%s %.0fs' % (Motion.Name, Motion.Duration) for Motion in Kit.Clips)))
        for Fault in Faults:
            print('    ✗ %s' % Fault)

        Manifest.append({
            'Name': Kit.Name,
            'Title': Kit.Title,
            'Department': Department,
            'Description': Kit.Description,
            'Summary': Kit.Summary,
            'Notes': Kit.Notes,
            'Document': str(DocumentPath.relative_to(RepositoryRoot)).replace('\\', '/'),
            'Mesh': 'Content/Geometry/StudioKit/%s.glb' % Kit.Name,
            'Wavefront': 'Content/Geometry/StudioKit/%s.obj' % Kit.Name,
            'Bodies': Facts.get('Bodies', 0),
            'Steps': Facts.get('Steps', 0),
            'Modifiers': Facts.get('Modifiers', 0),
            'Parameters': [
                {'Name': Entry.Name, 'Value': Entry.Value, 'Low': Entry.Low, 'High': Entry.High,
                 'Description': Entry.Description}
                for Entry in Document.Parameters],
            'Triangles': Triangles,
            'Vertices': Vertices,
            'Hover': round(Kit.Hover, 4),
            'Links': [Entry.Record() for Entry in Kit.Links],
            'Clips': [Motion.Record() for Motion in Kit.Clips],
            'Extent': [round((High[Axis] - Low[Axis]) * 1000.0, 1) for Axis in range(3)],
            'Rest': [round((RestHigh[Axis] - RestLow[Axis]) * 1000.0, 1) for Axis in range(3)],
            'Minimum': [round(Low[Axis], 4) for Axis in range(3)],
            'Maximum': [round(High[Axis], 4) for Axis in range(3)],
        })

    print('-' * 118)
    Totals = (sum(Entry['Triangles'] for Entry in Manifest), sum(Entry['Bodies'] for Entry in Manifest),
              sum(Entry['Modifiers'] for Entry in Manifest))
    print('%d parts · %d bodies · %d live modifiers · %d triangles · %.1f s'
          % (len(Manifest), Totals[1], Totals[2], Totals[0], time.time() - Started))

    ManifestPath = MeshRoot / 'CarrierRaceTrackManifest.json'
    if Options.only and ManifestPath.exists():
        Existing = json.loads(ManifestPath.read_text(encoding='utf-8')).get('Parts', [])
        Rebuilt = {Entry['Name'] for Entry in Manifest}
        Merged = {Entry['Name']: Entry for Entry in Existing if Entry['Name'] not in Rebuilt}
        Merged.update({Entry['Name']: Entry for Entry in Manifest})
        Order = [Builder().Name for _Dept, Builder in KitCatalogue]
        Manifest = [Merged[Name] for Name in Order if Name in Merged]
        Manifest.extend(Entry for Entry in Merged.values() if Entry['Name'] not in Order)
    ManifestPath.write_text(json.dumps({
        'Kit': 'Frontier Carrier Race Track (StudioKit package)',
        'Units': 'metres',
        'UpAxis': 'Z',
        'Generator': 'Automation/StudioKit/BuildCarrierRaceTrack.py',
        'Finishes': StudioFinishes,
        'Parts': Manifest,
    }, indent=2), encoding='utf-8')
    print('Manifest → %s' % ManifestPath.relative_to(RepositoryRoot))

    if FaultCount:
        print('\n%d fault(s) — fix these before the package ships.' % FaultCount)
        return 1
    print('Every document passes the Sketcher decoder rules; every solid is closed; '
          'every part sits on the plane it declares.')
    return 0


if __name__ == '__main__':
    raise SystemExit(Main())
