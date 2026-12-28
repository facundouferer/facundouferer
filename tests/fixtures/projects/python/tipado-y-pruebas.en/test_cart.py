import unittest

from cart import Cart


class CartTests(unittest.TestCase):
    def setUp(self):
        self.cart = Cart()

    def test_empty(self):
        self.assertEqual(self.cart.total(), 0)
        self.assertEqual(self.cart.most_expensive(), None)

    def test_discount(self):
        self.cart.add("bread", 900)
        self.assertAlmostEqual(self.cart.total(10), 810)

    def test_invalid_data(self):
        with self.assertRaises(ValueError):
            self.cart.add("salt", 0)
        with self.assertRaises(ValueError):
            self.cart.total(101)


if __name__ == "__main__":
    unittest.main()
