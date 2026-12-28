#include <iostream>
#include <string>
#include <vector>

class Shipment {
public:
    explicit Shipment(const std::string& destination) : destination_{destination} {}
    virtual ~Shipment() = default;
    virtual int cost() const = 0;
    virtual std::string type() const = 0;
    const std::string& destination() const { return destination_; }

private:
    std::string destination_;
};

class Ground : public Shipment {
public:
    Ground(const std::string& destination, int kilometers)
        : Shipment{destination}, kilometers_{kilometers} {}
    int cost() const override { return 100 + kilometers_ * 2; }
    std::string type() const override { return "ground"; }

private:
    int kilometers_;
};

class Air : public Shipment {
public:
    Air(const std::string& destination, int kilos) : Shipment{destination}, kilos_{kilos} {}
    int cost() const override { return 500 + kilos_ * 40; }
    std::string type() const override { return "air"; }

private:
    int kilos_;
};

int main() {
    const Ground a{"Rosario", 300};
    const Air b{"Ushuaia", 5};
    const Ground c{"Cordoba", 700};
    const std::vector<const Shipment*> shipments{&a, &b, &c};

    int total{0};
    for (const Shipment* shipment : shipments) {
        std::cout << shipment->destination() << " [" << shipment->type() << "]: " << shipment->cost() << '\n';
        total += shipment->cost();
    }
    std::cout << "Total: " << total << '\n';
    return 0;
}
