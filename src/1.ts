import * as readline from "readline";

class CuentaBancaria {

    private titular: string;
    private saldo: number;

    constructor(titular: string, saldoInicial: number) {
        this.titular = titular;
        this.saldo = saldoInicial;
    }

    depositar(monto: number): void {
        if (monto <= 0) {
            console.log("No se permiten montos negativos o cero para depositar.");
            return;
        }

        this.saldo += monto;
        console.log("Depósito realizado correctamente.");
    }

    retirar(monto: number): void {
        if (monto <= 0) {
            console.log("No se permiten montos negativos o cero para retirar.");
            return;
        }

        if (monto > this.saldo) {
            console.log("Fondos insuficientes.");
            return;
        }

        this.saldo -= monto;
        console.log("Retiro realizado correctamente.");
    }

    mostrarSaldo(): void {
        console.log("Saldo actual de " + this.titular + ": $" + this.saldo.toFixed(2));
    }
}

class AplicacionBanco {

    private rl: readline.Interface;
    private titular: string = "";
    private saldoInicial: number = 0;
    private cuenta!: CuentaBancaria;

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    iniciar(): void {
        this.pedirTitular();
    }

    pedirTitular(): void {
        this.rl.question("Ingrese el nombre del titular: ", (respuesta: string) => {
            this.titular = respuesta;
            this.pedirSaldoInicial();
        });
    }

    pedirSaldoInicial(): void {
        this.rl.question("Ingrese el saldo inicial: ", (respuesta: string) => {
            const saldo = Number(respuesta);

            if (saldo < 0) {
                console.log("El saldo inicial no puede ser negativo.");
                return this.pedirSaldoInicial();
            }

            this.saldoInicial = saldo;
            this.cuenta = new CuentaBancaria(this.titular, this.saldoInicial);

            this.pedirDeposito();
        });
    }

    pedirDeposito(): void {
        this.rl.question("Ingrese el monto a depositar: ", (respuesta: string) => {
            const monto = Number(respuesta);

            this.cuenta.depositar(monto);
            this.pedirRetiro();
        });
    }

    pedirRetiro(): void {
        this.rl.question("Ingrese el monto a retirar: ", (respuesta: string) => {
            const monto = Number(respuesta);

            this.cuenta.retirar(monto);
            this.cuenta.mostrarSaldo();
            this.cerrar();
        });
    }

    cerrar(): void {
        this.rl.close();
    }
}

const app = new AplicacionBanco();
app.iniciar();