#include <iostream>
#include <memory>
#include <string>
#include <vector>

struct Sensor {
    virtual ~Sensor() = default;
    virtual void report() const = 0;
};

struct Thermometer : Sensor {
    explicit Thermometer(int d) : degrees{d} {}
    void report() const override { std::cout << "Temperature " << degrees << '\n'; }
    int degrees;
};

struct Door : Sensor {
    explicit Door(bool o) : open{o} {}
    void report() const override { std::cout << (open ? "Door open" : "Door closed") << '\n'; }
    bool open;
};

std::unique_ptr<Sensor> create(char type) {
    if (type == 't') {
        return std::make_unique<Thermometer>(22);
    }
    return std::make_unique<Door>(type == 'o');
}

int main() {
    std::vector<std::unique_ptr<Sensor>> sensors{};
    for (const char type : std::string{"toc"}) {
        sensors.push_back(create(type));
    }
    for (const auto& sensor : sensors) {
        sensor->report();
    }

    std::weak_ptr<std::string> screen{};
    {
        const auto place = std::make_shared<std::string>("Warehouse");
        const auto panel = place;
        screen = place;
        std::cout << "Owners of " << *panel << ": " << place.use_count() << '\n';
    }
    std::cout << (screen.expired() ? "Place released" : "Place in use") << '\n';
    return 0;
}
