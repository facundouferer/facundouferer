#include <iostream>
#include <string>
#include <vector>

enum class Tamano { chica, mediana, grande };

struct Pedido {
    std::string sabor{};
    Tamano tamano{Tamano::chica};

    int precio() const {
        switch (tamano) {
            case Tamano::chica: return 6;
            case Tamano::mediana: return 9;
            case Tamano::grande: return 12;
        }
        return 0;
    }
};

class Caja {
public:
    bool cobrar(const Pedido& pedido, int pago) {
        if (pago < pedido.precio()) {
            return false;
        }
        total_ += pedido.precio();
        ++ventas_;
        return true;
    }

    int total() const { return total_; }
    int ventas() const { return ventas_; }

private:
    int total_{0};
    int ventas_{0};
};

int main() {
    const std::vector<Pedido> pedidos{
        {"muzzarella", Tamano::grande},
        {"fugazza", Tamano::mediana},
        {"napolitana", Tamano::chica},
    };
    const std::vector<int> pagos{20, 5, 6};

    Caja caja{};
    for (std::size_t i{0}; i < pedidos.size(); ++i) {
        const Pedido& pedido{pedidos.at(i)};
        std::cout << pedido.sabor << " (" << pedido.precio() << "): ";
        if (caja.cobrar(pedido, pagos.at(i))) {
            std::cout << "vuelto " << pagos.at(i) - pedido.precio() << '\n';
        } else {
            std::cout << "pago insuficiente\n";
        }
    }
    std::cout << "Ventas: " << caja.ventas() << '\n';
    std::cout << "Total en caja: " << caja.total() << '\n';
    return 0;
}
