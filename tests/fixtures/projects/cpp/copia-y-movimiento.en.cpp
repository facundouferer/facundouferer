#include <iostream>
#include <string>
#include <utility>

class Board {
public:
    Board() : strokes_{new std::string{}} {}
    ~Board() { delete strokes_; }

    Board(const Board& other) : strokes_{new std::string{other.text()}} {}
    Board(Board&& other) noexcept : strokes_{std::exchange(other.strokes_, nullptr)} {}

    Board& operator=(Board other) noexcept {
        std::swap(strokes_, other.strokes_);
        return *this;
    }

    void draw(char stroke) {
        if (strokes_ != nullptr) {
            *strokes_ += stroke;
        }
    }
    std::string text() const { return strokes_ == nullptr ? "" : *strokes_; }
    bool empty() const { return strokes_ == nullptr; }

private:
    std::string* strokes_;
};

void show(const std::string& name, const Board& board) {
    std::cout << name << ": ";
    if (board.empty()) {
        std::cout << "no board\n";
    } else {
        std::cout << '[' << board.text() << "]\n";
    }
}

int main() {
    Board original{};
    original.draw('/');
    original.draw('o');

    Board copy{original};
    copy.draw('x');
    show("original", original);
    show("copy", copy);

    const Board target{std::move(original)};
    show("target", target);
    show("original", original);

    original = copy;
    original.draw('+');
    show("original", original);
    show("copy", copy);
    return 0;
}
