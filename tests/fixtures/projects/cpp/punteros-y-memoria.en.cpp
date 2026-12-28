#include <iostream>
#include <string>
#include <vector>

int* find_highest(std::vector<int>& scores) {
    int* highest{nullptr};
    for (int& s : scores) {
        if (highest == nullptr || s > *highest) {
            highest = &s;
        }
    }
    return highest;
}

void reward(const std::string& name, std::vector<int>& scores) {
    std::cout << "Showcase " << name << ": ";
    int* highest{find_highest(scores)};
    if (highest == nullptr) {
        std::cout << "no scores\n";
        return;
    }
    std::cout << "record " << *highest;
    *highest += 50;
    std::cout << ", with bonus " << *highest << '\n';
}

int main() {
    std::vector<int> room_a{120, 340, 210};
    std::vector<int> room_b{};

    reward("A", room_a);
    reward("B", room_b);

    std::cout << "Final room A:";
    for (const int s : room_a) {
        std::cout << ' ' << s;
    }
    std::cout << '\n';
    return 0;
}
