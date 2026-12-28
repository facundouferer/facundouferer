#include <iostream>
#include "duracion.hpp"

int main() {
    int minutos{3};
    int segundos{135};

    mostrar("Marcado", minutos, segundos);
    normalizar(minutos, segundos);
    mostrar("Ajustado", minutos, segundos);
    std::cout << "Total: " << en_segundos(minutos, segundos) << " s\n";
    std::cout << "Meta de 10 min: " << en_segundos(10) << " s\n";
    std::cout << "Faltan: " << en_segundos(10) - en_segundos(minutos, segundos) << " s\n";
    return 0;
}
