
import Cuenta from "./cuenta.js";

// Herencia
class Cuentabanco extends Cuenta {
  constructor(titular, saldo, banco) {
    super(titular, saldo);
    this.banco = banco;
  }

  comprarArroz(monto) {
    if (this.saldo >= monto) {
      this.saldo -= monto;
      return "Compra realizada";
    } else {
      return "Saldo insuficiente";
    }
  }
}

const cuenta1 = new Cuentabanco("Lautaro", 5000, "Arroz");

console.log(cuenta1.comprarArroz(2000));
console.log(cuenta1.saldo);