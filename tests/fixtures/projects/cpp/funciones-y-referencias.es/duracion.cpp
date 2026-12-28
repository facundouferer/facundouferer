#include <iostream>
#include "duracion.hpp"

void normalizar(int& minutos, int& segundos) {
    minutos += segundos / 60;
    segundos %= 60;
}

int en_segundos(int minutos, int segundos) {
    return minutos * 60 + segundos;
}

void mostrar(const std::string& etiqueta, int minutos, int segundos) {
    std::cout << etiqueta << ": " << minutos << " min " << segundos << " s\n";
}
