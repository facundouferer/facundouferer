// check-stdin: "Salta\n21 30 18 33 27 fin\n"
#include <iostream>
#include <string>
#include <vector>

double promedio(const std::vector<int>& valores) {
    int suma{0};
    for (const int v : valores) {
        suma += v;
    }
    return static_cast<double>(suma) / static_cast<double>(valores.size());
}

int main() {
    std::string ciudad{};
    std::cout << "Ciudad: ";
    std::getline(std::cin, ciudad);

    std::vector<int> temperaturas{};
    int dato{};
    std::cout << "Temperaturas: ";
    while (std::cin >> dato) {
        temperaturas.push_back(dato);
    }

    if (temperaturas.empty()) {
        std::cout << "Sin datos\n";
        return 0;
    }

    int maxima{temperaturas.front()};
    std::vector<int> calidos{};
    for (const int t : temperaturas) {
        if (t > maxima) {
            maxima = t;
        }
        if (t >= 27) {
            calidos.push_back(t);
        }
    }

    std::cout << "Informe de " + ciudad << " (" << ciudad.size() << " letras)\n";
    std::cout << "Lecturas: " << temperaturas.size() << '\n';
    std::cout << "Máxima: " << maxima << '\n';
    std::cout << "Promedio: " << promedio(temperaturas) << '\n';
    std::cout << "Días cálidos:";
    for (const int t : calidos) {
        std::cout << ' ' << t;
    }
    std::cout << '\n';
    return 0;
}
