#include <iostream>
#include <string>
#include <vector>

class Turno {
public:
    Turno(const std::string& persona, int minutos)
        : persona_{persona}, minutos_{minutos > 0 ? minutos : 15} {
        std::cout << "Abre turno de " << persona_ << " (" << minutos_ << " min)\n";
    }
    explicit Turno(const std::string& persona) : Turno{persona, 30} {}
    ~Turno() {
        std::cout << "Cierra turno de " << persona_ << '\n';
    }

    void anotar(int valor) { mediciones_.push_back(valor); }
    std::size_t cantidad() const { return mediciones_.size(); }

private:
    std::string persona_;
    int minutos_;
    std::vector<int> mediciones_{};
};

void practica() {
    Turno turno{"Bruno", -5};
    turno.anotar(7);
    turno.anotar(9);
    std::cout << "Mediciones: " << turno.cantidad() << '\n';
}

int main() {
    const Turno jefa{"Ada"};
    practica();
    {
        const Turno visita{"Carla", 10};
        std::cout << "Mediciones: " << visita.cantidad() << '\n';
    }
    std::cout << "Fin del día\n";
    return 0;
}
