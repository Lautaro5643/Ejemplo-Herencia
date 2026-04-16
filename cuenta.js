
export default class cuenta {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(monto) {
    this.saldo += monto;
  }
}
