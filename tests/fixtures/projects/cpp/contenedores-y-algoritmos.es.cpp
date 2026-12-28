#include <algorithm>
#include <iostream>
#include <map>
#include <numeric>
#include <set>
#include <string>
#include <vector>

struct Llegada {
    std::string nombre;
    std::string club;
    int segundos;
};

int main() {
    std::vector<Llegada> llegadas{
        {"Lola", "Norte", 312},
        {"Iván", "Sur", 298},
        {"Mora", "Norte", 305},
        {"Teo", "Este", 341},
        {"Juli", "Sur", 327},
    };

    std::ranges::sort(llegadas, [](const Llegada& a, const Llegada& b) {
        return a.segundos < b.segundos;
    });

    std::map<std::string, int> por_club{};
    std::set<std::string> clubes{};
    int puesto{1};
    for (const auto& l : llegadas) {
        std::cout << puesto << ". " << l.nombre << " (" << l.club << ") " << l.segundos << '\n';
        ++por_club[l.club];
        clubes.insert(l.club);
        ++puesto;
    }

    for (const auto& [club, cantidad] : por_club) {
        std::cout << club << ": " << cantidad << '\n';
    }

    const int total{std::accumulate(llegadas.begin(), llegadas.end(), 0,
        [](int suma, const Llegada& l) { return suma + l.segundos; })};
    const int limite{320};
    const auto rapidos = std::count_if(llegadas.begin(), llegadas.end(),
        [limite](const Llegada& l) { return l.segundos < limite; });

    std::cout << "Clubes: " << clubes.size() << '\n';
    std::cout << "Promedio: " << total / static_cast<double>(llegadas.size()) << '\n';
    std::cout << "Bajo " << limite << ": " << rapidos << '\n';
    return 0;
}
