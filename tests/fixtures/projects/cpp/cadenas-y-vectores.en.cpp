// check-stdin: "Salta\n21 30 18 33 27 end\n"
#include <iostream>
#include <string>
#include <vector>

double average(const std::vector<int>& values) {
    int sum{0};
    for (const int v : values) {
        sum += v;
    }
    return static_cast<double>(sum) / static_cast<double>(values.size());
}

int main() {
    std::string city{};
    std::cout << "City: ";
    std::getline(std::cin, city);

    std::vector<int> temperatures{};
    int item{};
    std::cout << "Temperatures: ";
    while (std::cin >> item) {
        temperatures.push_back(item);
    }

    if (temperatures.empty()) {
        std::cout << "No data\n";
        return 0;
    }

    int highest{temperatures.front()};
    std::vector<int> warm{};
    for (const int t : temperatures) {
        if (t > highest) {
            highest = t;
        }
        if (t >= 27) {
            warm.push_back(t);
        }
    }

    std::cout << "Report for " + city << " (" << city.size() << " letters)\n";
    std::cout << "Readings: " << temperatures.size() << '\n';
    std::cout << "Highest: " << highest << '\n';
    std::cout << "Average: " << average(temperatures) << '\n';
    std::cout << "Warm days:";
    for (const int t : warm) {
        std::cout << ' ' << t;
    }
    std::cout << '\n';
    return 0;
}
