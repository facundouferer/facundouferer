#pragma once
#include <string>

void normalize(int& minutes, int& seconds);
int in_seconds(int minutes, int seconds = 0);
void show(const std::string& label, int minutes, int seconds);
