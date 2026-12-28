#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct Sensor {
    virtual ~Sensor() = default;
    virtual void informar() const = 0;
};

struct Termometro : Sensor {
    explicit Termometro(int g) : grados{g} {}
    void informar() const override { std::cout << "Temperatura " << grados << '\n'; }
    int grados;
};

struct Puerta : Sensor {
    explicit Puerta(bool a) : abierta{a} {}
    void informar() const override { std::cout << (abierta ? "Puerta abierta" : "Puerta cerrada") << '\n'; }
    bool abierta;
};

std::unique_ptr<Sensor> crear(char tipo) {
    if (tipo == 't') {
        return std::make_unique<Termometro>(22);
    }
    return std::make_unique<Puerta>(tipo == 'a');
}

int main() {
    std::vector<std::unique_ptr<Sensor>> sensores{};
    for (const char tipo : std::string{"tac"}) {
        sensores.push_back(crear(tipo));
    }
    for (const auto& sensor : sensores) {
        sensor->informar();
    }

    std::weak_ptr<std::string> pantalla{};
    {
        const auto lugar = std::make_shared<std::string>("Depósito");
        const auto panel = lugar;
        pantalla = lugar;
        std::cout << "Dueños de " << *panel << ": " << lugar.use_count() << '\n';
    }
    std::cout << (pantalla.expired() ? "Lugar liberado" : "Lugar en uso") << '\n';
    return 0;
}
