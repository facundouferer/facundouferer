class Cuenta:
    creadas = 0

    def __init__(self, titular, saldo=0):
        self.titular = titular
        self._saldo = saldo
        self.movimientos = []
        Cuenta.creadas += 1

    @property
    def saldo(self):
        return self._saldo

    def depositar(self, monto):
        if monto <= 0:
            raise ValueError("el monto debe ser positivo")
        self._saldo += monto
        self.movimientos.append(f"+{monto}")

    def retirar(self, monto):
        if monto > self._saldo:
            raise ValueError("saldo insuficiente")
        self._saldo -= monto
        self.movimientos.append(f"-{monto}")

    def __str__(self):
        return f"{self.titular}: ${self.saldo}"


ana = Cuenta("Ana", 1000)
luis = Cuenta("Luis")

ana.depositar(500)
ana.retirar(200)
luis.depositar(300)

for operacion, monto in [(luis.retirar, 900), (ana.depositar, -5)]:
    try:
        operacion(monto)
    except ValueError as error:
        print(f"Rechazado: {error}")

print(ana)
print(luis)
print(f"Movimientos de Ana: {ana.movimientos}")
print(f"Cuentas creadas: {Cuenta.creadas}")
