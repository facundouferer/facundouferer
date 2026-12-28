// check-stdin: "8 25 70 -3 16 40 fin\n"
#include <iostream>

int main() {
    int menores{0};
    int adultos{0};
    int mayores{0};
    int recaudado{0};
    int edad{};

    std::cout << "Edades: ";
    while (std::cin >> edad) {
        if (edad < 0) {
            std::cout << "Edad ignorada: " << edad << '\n';
            continue;
        }
        if (edad < 18) {
            ++menores;
        } else if (edad < 65) {
            ++adultos;
            recaudado += 10;
        } else {
            ++mayores;
            recaudado += 5;
        }
    }

    std::cout << "Menores: " << menores << '\n';
    std::cout << "Adultos: " << adultos << '\n';
    std::cout << "Mayores: " << mayores << '\n';
    std::cout << "Recaudado: " << recaudado << '\n';
    std::cout << "Mapa de adultos: ";
    for (int i{0}; i < adultos; ++i) {
        std::cout << '*';
    }
    std::cout << '\n';
    return 0;
}
