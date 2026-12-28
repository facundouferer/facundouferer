#include <iostream>
#include "duration.hpp"

void normalize(int& minutes, int& seconds) {
    minutes += seconds / 60;
    seconds %= 60;
}

int in_seconds(int minutes, int seconds) {
    return minutes * 60 + seconds;
}

void show(const std::string& label, int minutes, int seconds) {
    std::cout << label << ": " << minutes << " min " << seconds << " s\n";
}
