from cart import Cart


def main() -> None:
    cart = Cart()
    print(f"Empty: {cart.total():.2f} {cart.most_expensive()}")
    cart.add("bread", 900)
    cart.add("cheese", 4500)
    print(f"Total: {cart.total():.2f}")
    print(f"With 10%: {cart.total(10):.2f}")
    print(f"Most expensive: {cart.most_expensive()}")
    try:
        cart.add("salt", 0)
    except ValueError as error:
        print(f"Rejected: {error}")


if __name__ == "__main__":
    main()
