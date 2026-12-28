#include <concepts>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

template <typename T>
class Record {
public:
    explicit Record(const std::string& name) : name_{name} {}

    void add(T value) { values_.push_back(std::move(value)); }
    const std::string& name() const { return name_; }
    const std::vector<T>& values() const { return values_; }

    T highest() const {  // needs at least one value
        T result{values_.at(0)};
        for (const auto& v : values_) {
            if (result < v) {
                result = v;
            }
        }
        return result;
    }

private:
    std::string name_;
    std::vector<T> values_{};
};

template <std::integral T>
T sum(const std::vector<T>& values) {
    T total{0};
    for (const T v : values) {
        total += v;
    }
    return total;
}

template <typename T>
void report(const Record<T>& record) {
    std::cout << record.name() << ": " << record.values().size()
              << " marks, highest " << record.highest() << '\n';
}

int main() {
    Record<int> jumps{"Jumps"};
    jumps.add(12);
    jumps.add(31);
    jumps.add(7);

    Record<double> times{"Times"};
    times.add(9.8);
    times.add(10.4);

    Record<std::string> teams{"Teams"};
    teams.add("lynx");
    teams.add("wolf");
    teams.add("puma");

    report(jumps);
    report(times);
    report(teams);
    std::cout << "Sum of jumps: " << sum(jumps.values()) << '\n';
    return 0;
}
