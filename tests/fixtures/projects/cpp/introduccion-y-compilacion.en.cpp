#include <iostream>

/* Entrance sign of a book fair. */
int main() {
    std::cout << "=== Book Fair ===" << '\n';
    std::cout << "Hours: 10 to 18" << '\n';
    std::cout << "Hours open: " << 18 - 10 << '\n';  // the program does the math
    std::cout << "3 books x 4 = " << 3 * 4 << '\n';
    std::cout << "Free entry" << '\n';
    return 0;
}
