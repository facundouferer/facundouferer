#include <iostream>
#include <string>
#include <vector>

class Envio {
public:
    explicit Envio(const std::string& destino) : destino_{destino} {}
    virtual ~Envio() = default;
    virtual int costo() const = 0;
    virtual std::string tipo() const = 0;
    const std::string& destino() const { return destino_; }

private:
    std::string destino_;
};

class Terrestre : public Envio {
public:
    Terrestre(const std::string& destino, int kilometros)
        : Envio{destino}, kilometros_{kilometros} {}
    int costo() const override { return 100 + kilometros_ * 2; }
    std::string tipo() const override { return "terrestre"; }

private:
    int kilometros_;
};

class Aereo : public Envio {
public:
    Aereo(const std::string& destino, int kilos) : Envio{destino}, kilos_{kilos} {}
    int costo() const override { return 500 + kilos_ * 40; }
    std::string tipo() const override { return "aéreo"; }

private:
    int kilos_;
};

int main() {
    const Terrestre a{"Rosario", 300};
    const Aereo b{"Ushuaia", 5};
    const Terrestre c{"Córdoba", 700};
    const std::vector<const Envio*> envios{&a, &b, &c};

    int total{0};
    for (const Envio* envio : envios) {
        std::cout << envio->destino() << " [" << envio->tipo() << "]: " << envio->costo() << '\n';
        total += envio->costo();
    }
    std::cout << "Total: " << total << '\n';
    return 0;
}
