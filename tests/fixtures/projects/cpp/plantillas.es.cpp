#include <concepts>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

template <typename T>
class Registro {
public:
    explicit Registro(const std::string& nombre) : nombre_{nombre} {}

    void anotar(T valor) { valores_.push_back(std::move(valor)); }
    const std::string& nombre() const { return nombre_; }
    const std::vector<T>& valores() const { return valores_; }

    T mayor() const {  // requiere al menos un valor
        T resultado{valores_.at(0)};
        for (const auto& v : valores_) {
            if (resultado < v) {
                resultado = v;
            }
        }
        return resultado;
    }

private:
    std::string nombre_;
    std::vector<T> valores_{};
};

template <std::integral T>
T sumar(const std::vector<T>& valores) {
    T total{0};
    for (const T v : valores) {
        total += v;
    }
    return total;
}

template <typename T>
void informar(const Registro<T>& registro) {
    std::cout << registro.nombre() << ": " << registro.valores().size()
              << " marcas, mayor " << registro.mayor() << '\n';
}

int main() {
    Registro<int> saltos{"Saltos"};
    saltos.anotar(12);
    saltos.anotar(31);
    saltos.anotar(7);

    Registro<double> tiempos{"Tiempos"};
    tiempos.anotar(9.8);
    tiempos.anotar(10.4);

    Registro<std::string> equipos{"Equipos"};
    equipos.anotar("lince");
    equipos.anotar("zorro");
    equipos.anotar("puma");

    informar(saltos);
    informar(tiempos);
    informar(equipos);
    std::cout << "Suma de saltos: " << sumar(saltos.valores()) << '\n';
    return 0;
}
