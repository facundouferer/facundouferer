// check-stdin: "3 2.5\nAna Ruiz\n"
#include <iostream>
#include <string>

int main() {
    const double fee{0.1};
    int coffees{};
    double price{};
    std::string customer{};

    std::cout << "Amount and price: ";
    std::cin >> coffees >> price;
    std::cout << "Customer name: ";
    std::getline(std::cin >> std::ws, customer);

    const double subtotal{coffees * price};
    const double total{subtotal + subtotal * fee};

    std::cout << "--- Receipt ---\n";
    std::cout << "Customer: " << customer << '\n';
    std::cout << "Subtotal: " << subtotal << '\n';
    std::cout << "Total with service: " << total << '\n';
    std::cout << "Full trays of cups: " << coffees / 2 << ", loose: " << coffees % 2 << '\n';
    return 0;
}
