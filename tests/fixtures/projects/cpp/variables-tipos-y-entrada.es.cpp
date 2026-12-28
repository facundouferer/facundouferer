// check-stdin: "3 2.5\nAna Ruiz\n"
#include <iostream>
#include <string>

int main() {
    const double recargo{0.1};
    int cafes{};
    double precio{};
    std::string cliente{};

    std::cout << "Cantidad y precio: ";
    std::cin >> cafes >> precio;
    std::cout << "Nombre del cliente: ";
    std::getline(std::cin >> std::ws, cliente);

    const double subtotal{cafes * precio};
    const double total{subtotal + subtotal * recargo};

    std::cout << "--- Recibo ---\n";
    std::cout << "Cliente: " << cliente << '\n';
    std::cout << "Subtotal: " << subtotal << '\n';
    std::cout << "Total con servicio: " << total << '\n';
    std::cout << "Tazas por bandeja llena: " << cafes / 2 << ", sueltas: " << cafes % 2 << '\n';
    return 0;
}
