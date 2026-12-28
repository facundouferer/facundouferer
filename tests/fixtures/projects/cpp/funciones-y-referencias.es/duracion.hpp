#pragma once
#include <string>

void normalizar(int& minutos, int& segundos);
int en_segundos(int minutos, int segundos = 0);
void mostrar(const std::string& etiqueta, int minutos, int segundos);
