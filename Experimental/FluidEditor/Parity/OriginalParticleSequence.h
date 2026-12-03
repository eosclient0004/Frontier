#pragma once
// Standalone C++20 mirror of Engine/OriginalParticleSequence.js and the original
// Particle Studio WGSL emitParticles. Kept with the HTML reference until the GPU
// source backend is integrated; no Engine/ build or Actions run is implied.

#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <stdexcept>

namespace Frontier::OriginalParticles
{
inline uint32_t Hash(uint32_t value)
{
    value ^= value >> 16u;
    value *= 0x7feb352du;
    value ^= value >> 15u;
    value *= 0x846ca68bu;
    value ^= value >> 16u;
    return value;
}

inline double Random(uint32_t& state)
{
    state = Hash(state + 0x9e3779b9u);
    return static_cast<double>(state & 0xffffffu) / 16777216.0;
}

inline uint32_t Seed(uint32_t tick, uint32_t systemNumber)
{
    const uint32_t integer = tick * 7919u + systemNumber * 104729u;
    return static_cast<uint32_t>(static_cast<float>(integer));
}

struct Emission
{
    uint32_t tick;
    uint32_t seed;
    uint32_t head;
    uint32_t released;
};

class Sequence
{
public:
    Sequence(uint32_t capacity, double rate, uint32_t systemNumber = 0)
        : capacity_(capacity), rate_(rate), systemNumber_(systemNumber)
    {
        if (capacity == 0 || !std::isfinite(rate) || rate < 0) throw std::invalid_argument("Invalid source emitter");
    }

    Emission Advance(double deltaTime = 1.0 / 60.0)
    {
        if (!std::isfinite(deltaTime) || deltaTime <= 0) throw std::invalid_argument("Invalid tick duration");
        ++tick_;
        accumulated_ += rate_ * deltaTime;
        const auto count = static_cast<uint32_t>(std::min<double>(capacity_, std::floor(accumulated_)));
        accumulated_ -= std::floor(accumulated_);
        const Emission result{tick_, Seed(tick_, systemNumber_), head_, count};
        head_ = (head_ + count) % capacity_;
        return result;
    }

    struct Snapshot { uint32_t tick; uint32_t head; double accumulated; };
    Snapshot Save() const { return {tick_, head_, accumulated_}; }
    void Restore(Snapshot snapshot)
    {
        if (snapshot.head >= capacity_ || !std::isfinite(snapshot.accumulated) || snapshot.accumulated < 0 || snapshot.accumulated >= 1)
            throw std::invalid_argument("Invalid emitter checkpoint");
        tick_ = snapshot.tick;
        head_ = snapshot.head;
        accumulated_ = snapshot.accumulated;
    }

private:
    uint32_t capacity_;
    double rate_;
    uint32_t systemNumber_;
    uint32_t tick_ = 0;
    uint32_t head_ = 0;
    double accumulated_ = 0;
};

struct Recipe
{
    uint32_t kind, emitShape, shape, capacity;
    std::array<double, 3> origin, dir;
    double spread, speedMin, speedMax, lifeMin, lifeMax, sizeStart, sizeScale;
    std::array<double, 4> colA;
};

struct Particle
{
    uint32_t slot;
    std::array<double, 3> position, velocity;
    double age, life;
    std::array<double, 4> colour;
    double size, angle, spin;
    uint32_t seed;
};

inline Particle SpawnPoint(const Recipe& recipe, Emission emission, uint32_t index)
{
    if (recipe.kind != 0 || recipe.emitShape != 0 || recipe.shape != 0 || index >= emission.released)
        throw std::invalid_argument("Only original kind 0 point/streak emission is ported");
    const uint32_t slot = (emission.head + index) % recipe.capacity;
    uint32_t state = Hash(slot * 2654435761u + emission.seed * 40503u + 12345u);
    std::array<double, 7> r{};
    for (double& value : r) value = Random(state);
    const auto& v = recipe.dir;
    const double length = std::hypot(v[0], v[1], v[2]);
    const double scale = length > 0 ? length : 1.0;
    const std::array<double, 3> d{v[0] / scale, v[1] / scale, v[2] / scale};
    const std::array<double, 3> helper = std::abs(d[1]) > 0.95 ? std::array<double, 3>{1, 0, 0} : std::array<double, 3>{0, 1, 0};
    const auto cross = [](auto a, auto b) -> std::array<double, 3> {
        return {a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]};
    };
    auto t = cross(helper, d);
    const double tangentLength = std::hypot(t[0], t[1], t[2]);
    if (tangentLength <= 0) throw std::invalid_argument("Invalid launch direction");
    for (auto& component : t) component /= tangentLength;
    const auto b = cross(d, t);
    const double cosTheta = 1 - r[4] * (1 - std::cos(recipe.spread));
    const double sinTheta = std::sqrt(std::max(0.0, 1 - cosTheta*cosTheta));
    const double phi = 6.2831853 * r[5];
    const std::array<double, 3> local{sinTheta*std::cos(phi), sinTheta*std::sin(phi), cosTheta};
    const double speed = recipe.speedMin + (recipe.speedMax - recipe.speedMin)*r[6];
    std::array<double, 3> velocity{};
    for (int axis = 0; axis < 3; ++axis)
        velocity[axis] = (t[axis]*local[0] + b[axis]*local[1] + d[axis]*local[2])*speed;
    return {slot, recipe.origin, velocity, 0.0,
        recipe.lifeMin + (recipe.lifeMax - recipe.lifeMin)*r[3], recipe.colA,
        recipe.sizeStart*recipe.sizeScale, r[0]*6.2831853, (r[1]-0.5)*4, state & 0xffffffu};
}
}
