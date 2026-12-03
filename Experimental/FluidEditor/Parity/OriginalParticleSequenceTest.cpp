#include "OriginalParticleSequence.h"
#include <iomanip>
#include <iostream>

int main()
{
    using namespace Frontier::OriginalParticles;
    std::cout << std::setprecision(17);
    for (uint32_t index : {0u, 1u, 0x12345678u, 0xffffffffu})
        std::cout << "H " << index << ' ' << Hash(index) << '\n';
    const Recipe recipe{0, 0, 0, 3000, {-3, 0.4, 0}, {0, 1, 0},
        0.6, 2, 6, 0.6, 1.6, 0.035, 1, {1, 0.92, 0.55, 1}};
    Sequence sequence(recipe.capacity, 160, 7);
    for (uint32_t tick = 0; tick < 180; ++tick)
    {
        if (tick == 90)
        {
            const auto saved = sequence.Save();
            sequence.Advance();
            sequence.Restore(saved);
        }
        const auto emission = sequence.Advance();
        std::cout << "E " << emission.tick << ' ' << emission.seed << ' ' << emission.head << ' ' << emission.released << '\n';
        if (emission.released == 0) continue;
        const auto particle = SpawnPoint(recipe, emission, 0);
        std::cout << "P " << particle.slot << ' ' << particle.seed;
        for (double value : particle.position) std::cout << ' ' << value;
        for (double value : particle.velocity) std::cout << ' ' << value;
        std::cout << ' ' << particle.life << ' ' << particle.size << ' ' << particle.angle << ' ' << particle.spin << '\n';
    }
}
