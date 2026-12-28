#include <iostream>
#include "duration.hpp"

int main() {
    int minutes{3};
    int seconds{135};

    show("Recorded", minutes, seconds);
    normalize(minutes, seconds);
    show("Adjusted", minutes, seconds);
    std::cout << "Total: " << in_seconds(minutes, seconds) << " s\n";
    std::cout << "10 min goal: " << in_seconds(10) << " s\n";
    std::cout << "Remaining: " << in_seconds(10) - in_seconds(minutes, seconds) << " s\n";
    return 0;
}
