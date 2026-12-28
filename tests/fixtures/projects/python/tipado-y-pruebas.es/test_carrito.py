import unittest

from carrito import Carrito


class PruebasCarrito(unittest.TestCase):
    def setUp(self):
        self.carrito = Carrito()

    def test_vacio(self):
        self.assertEqual(self.carrito.total(), 0)
        self.assertEqual(self.carrito.mas_caro(), None)

    def test_descuento(self):
        self.carrito.agregar("pan", 900)
        self.assertAlmostEqual(self.carrito.total(10), 810)

    def test_datos_invalidos(self):
        with self.assertRaises(ValueError):
            self.carrito.agregar("sal", 0)
        with self.assertRaises(ValueError):
            self.carrito.total(101)


if __name__ == "__main__":
    unittest.main()
