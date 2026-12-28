#include <iostream>
#include <string>
#include <vector>

int* buscar_mayor(std::vector<int>& puntajes) {
    int* mayor{nullptr};
    for (int& p : puntajes) {
        if (mayor == nullptr || p > *mayor) {
            mayor = &p;
        }
    }
    return mayor;
}

void premiar(const std::string& nombre, std::vector<int>& puntajes) {
    std::cout << "Vitrina " << nombre << ": ";
    int* mayor{buscar_mayor(puntajes)};
    if (mayor == nullptr) {
        std::cout << "sin puntajes\n";
        return;
    }
    std::cout << "récord " << *mayor;
    *mayor += 50;
    std::cout << ", con premio " << *mayor << '\n';
}

int main() {
    std::vector<int> sala_a{120, 340, 210};
    std::vector<int> sala_b{};

    premiar("A", sala_a);
    premiar("B", sala_b);

    std::cout << "Sala A final:";
    for (const int p : sala_a) {
        std::cout << ' ' << p;
    }
    std::cout << '\n';
    return 0;
}
