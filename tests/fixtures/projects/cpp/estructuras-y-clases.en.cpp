#include <iostream>
#include <string>
#include <vector>

enum class Size { small, medium, large };

struct Order {
    std::string flavor{};
    Size size{Size::small};

    int price() const {
        switch (size) {
            case Size::small: return 6;
            case Size::medium: return 9;
            case Size::large: return 12;
        }
        return 0;
    }
};

class Register {
public:
    bool charge(const Order& order, int payment) {
        if (payment < order.price()) {
            return false;
        }
        total_ += order.price();
        ++sales_;
        return true;
    }

    int total() const { return total_; }
    int sales() const { return sales_; }

private:
    int total_{0};
    int sales_{0};
};

int main() {
    const std::vector<Order> orders{
        {"margherita", Size::large},
        {"onion", Size::medium},
        {"neapolitan", Size::small},
    };
    const std::vector<int> payments{20, 5, 6};

    Register till{};
    for (std::size_t i{0}; i < orders.size(); ++i) {
        const Order& order{orders.at(i)};
        std::cout << order.flavor << " (" << order.price() << "): ";
        if (till.charge(order, payments.at(i))) {
            std::cout << "change " << payments.at(i) - order.price() << '\n';
        } else {
            std::cout << "not enough money\n";
        }
    }
    std::cout << "Sales: " << till.sales() << '\n';
    std::cout << "Total in register: " << till.total() << '\n';
    return 0;
}
