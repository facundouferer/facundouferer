#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>

class InvalidExpense : public std::runtime_error {
public:
    explicit InvalidExpense(const std::string& item)
        : std::runtime_error{"invalid expense: " + item} {}
};

void record(const std::string& path, const std::string& item, int amount) {
    if (amount <= 0) {
        throw InvalidExpense{item};
    }
    std::ofstream out{path, std::ios::app};
    if (!out) {
        throw std::runtime_error{"could not open " + path};
    }
    out << item << ' ' << amount << '\n';
}

int add_up(const std::string& path) {
    std::ifstream in{path};
    if (!in) {
        throw std::runtime_error{"could not open " + path};
    }
    std::string item{};
    int amount{};
    int total{0};
    while (in >> item >> amount) {
        std::cout << "- " << item << ": " << amount << '\n';
        total += amount;
    }
    return total;
}

void attempt(const std::string& path, const std::string& item, int amount) {
    try {
        record(path, item, amount);
        std::cout << "recorded " << item << '\n';
    } catch (const InvalidExpense& error) {
        std::cout << error.what() << '\n';
    }
}

int main() {
    const std::string path{"expenses.txt"};
    {
        std::ofstream clear{path};
    }
    attempt(path, "bread", 1200);
    attempt(path, "cinema", 0);
    attempt(path, "ticket", 800);

    try {
        const int total{add_up(path)};
        std::cout << "Total: " << total << '\n';
        const int previous{add_up("old.txt")};
        std::cout << "Previous: " << previous << '\n';
    } catch (const std::runtime_error& error) {
        std::cout << error.what() << '\n';
    }
    return 0;
}
