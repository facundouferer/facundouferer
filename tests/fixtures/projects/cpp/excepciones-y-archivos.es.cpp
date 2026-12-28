#include <fstream>
#include <iostream>
#include <stdexcept>
#include <string>

class GastoInvalido : public std::runtime_error {
public:
    explicit GastoInvalido(const std::string& concepto)
        : std::runtime_error{"gasto inválido: " + concepto} {}
};

void anotar(const std::string& ruta, const std::string& concepto, int monto) {
    if (monto <= 0) {
        throw GastoInvalido{concepto};
    }
    std::ofstream salida{ruta, std::ios::app};
    if (!salida) {
        throw std::runtime_error{"no se pudo abrir " + ruta};
    }
    salida << concepto << ' ' << monto << '\n';
}

int sumar(const std::string& ruta) {
    std::ifstream entrada{ruta};
    if (!entrada) {
        throw std::runtime_error{"no se pudo abrir " + ruta};
    }
    std::string concepto{};
    int monto{};
    int total{0};
    while (entrada >> concepto >> monto) {
        std::cout << "- " << concepto << ": " << monto << '\n';
        total += monto;
    }
    return total;
}

void intentar(const std::string& ruta, const std::string& concepto, int monto) {
    try {
        anotar(ruta, concepto, monto);
        std::cout << "anotado " << concepto << '\n';
    } catch (const GastoInvalido& error) {
        std::cout << error.what() << '\n';
    }
}

int main() {
    const std::string ruta{"gastos.txt"};
    {
        std::ofstream vaciar{ruta};
    }
    intentar(ruta, "pan", 1200);
    intentar(ruta, "cine", 0);
    intentar(ruta, "boleto", 800);

    try {
        const int total{sumar(ruta)};
        std::cout << "Total: " << total << '\n';
        const int anteriores{sumar("viejos.txt")};
        std::cout << "Anteriores: " << anteriores << '\n';
    } catch (const std::runtime_error& error) {
        std::cout << error.what() << '\n';
    }
    return 0;
}
