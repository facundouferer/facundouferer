#include <iostream>
#include <string>
#include <utility>

class Pizarra {
public:
    Pizarra() : trazos_{new std::string{}} {}
    ~Pizarra() { delete trazos_; }

    Pizarra(const Pizarra& otra) : trazos_{new std::string{otra.texto()}} {}
    Pizarra(Pizarra&& otra) noexcept : trazos_{std::exchange(otra.trazos_, nullptr)} {}

    Pizarra& operator=(Pizarra otra) noexcept {
        std::swap(trazos_, otra.trazos_);
        return *this;
    }

    void dibujar(char trazo) {
        if (trazos_ != nullptr) {
            *trazos_ += trazo;
        }
    }
    std::string texto() const { return trazos_ == nullptr ? "" : *trazos_; }
    bool vacia() const { return trazos_ == nullptr; }

private:
    std::string* trazos_;
};

void mostrar(const std::string& nombre, const Pizarra& pizarra) {
    std::cout << nombre << ": ";
    if (pizarra.vacia()) {
        std::cout << "sin pizarra\n";
    } else {
        std::cout << '[' << pizarra.texto() << "]\n";
    }
}

int main() {
    Pizarra original{};
    original.dibujar('/');
    original.dibujar('o');

    Pizarra copia{original};
    copia.dibujar('x');
    mostrar("original", original);
    mostrar("copia", copia);

    const Pizarra destino{std::move(original)};
    mostrar("destino", destino);
    mostrar("original", original);

    original = copia;
    original.dibujar('+');
    mostrar("original", original);
    mostrar("copia", copia);
    return 0;
}
