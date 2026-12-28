#include <algorithm>
#include <iostream>
#include <map>
#include <numeric>
#include <set>
#include <string>
#include <vector>

struct Arrival {
    std::string name;
    std::string club;
    int seconds;
};

int main() {
    std::vector<Arrival> arrivals{
        {"Lola", "North", 312},
        {"Ivan", "South", 298},
        {"Mora", "North", 305},
        {"Teo", "East", 341},
        {"Juli", "South", 327},
    };

    std::ranges::sort(arrivals, [](const Arrival& a, const Arrival& b) {
        return a.seconds < b.seconds;
    });

    std::map<std::string, int> per_club{};
    std::set<std::string> clubs{};
    int place{1};
    for (const auto& a : arrivals) {
        std::cout << place << ". " << a.name << " (" << a.club << ") " << a.seconds << '\n';
        ++per_club[a.club];
        clubs.insert(a.club);
        ++place;
    }

    for (const auto& [club, count] : per_club) {
        std::cout << club << ": " << count << '\n';
    }

    const int total{std::accumulate(arrivals.begin(), arrivals.end(), 0,
        [](int sum, const Arrival& a) { return sum + a.seconds; })};
    const int limit{320};
    const auto fast = std::count_if(arrivals.begin(), arrivals.end(),
        [limit](const Arrival& a) { return a.seconds < limit; });

    std::cout << "Clubs: " << clubs.size() << '\n';
    std::cout << "Average: " << total / static_cast<double>(arrivals.size()) << '\n';
    std::cout << "Under " << limit << ": " << fast << '\n';
    return 0;
}
