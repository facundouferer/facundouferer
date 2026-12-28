// check-stdin: "8 25 70 -3 16 40 end\n"
#include <iostream>

int main() {
    int children{0};
    int adults{0};
    int seniors{0};
    int collected{0};
    int age{};

    std::cout << "Ages: ";
    while (std::cin >> age) {
        if (age < 0) {
            std::cout << "Ignored age: " << age << '\n';
            continue;
        }
        if (age < 18) {
            ++children;
        } else if (age < 65) {
            ++adults;
            collected += 10;
        } else {
            ++seniors;
            collected += 5;
        }
    }

    std::cout << "Children: " << children << '\n';
    std::cout << "Adults: " << adults << '\n';
    std::cout << "Seniors: " << seniors << '\n';
    std::cout << "Collected: " << collected << '\n';
    std::cout << "Adult chart: ";
    for (int i{0}; i < adults; ++i) {
        std::cout << '*';
    }
    std::cout << '\n';
    return 0;
}
