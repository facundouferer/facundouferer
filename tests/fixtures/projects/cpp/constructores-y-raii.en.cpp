#include <iostream>
#include <string>
#include <vector>

class Shift {
public:
    Shift(const std::string& person, int minutes)
        : person_{person}, minutes_{minutes > 0 ? minutes : 15} {
        std::cout << "Open shift of " << person_ << " (" << minutes_ << " min)\n";
    }
    explicit Shift(const std::string& person) : Shift{person, 30} {}
    ~Shift() {
        std::cout << "Close shift of " << person_ << '\n';
    }

    void record(int value) { readings_.push_back(value); }
    std::size_t count() const { return readings_.size(); }

private:
    std::string person_;
    int minutes_;
    std::vector<int> readings_{};
};

void practice() {
    Shift shift{"Bruno", -5};
    shift.record(7);
    shift.record(9);
    std::cout << "Readings: " << shift.count() << '\n';
}

int main() {
    const Shift lead{"Ada"};
    practice();
    {
        const Shift visitor{"Carla", 10};
        std::cout << "Readings: " << visitor.count() << '\n';
    }
    std::cout << "End of day\n";
    return 0;
}
