abstract class CuentaBancaria {
    titular: string;
    saldo: number;

    constructor(titular: string, saldo: number) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto: number): void {
        this.saldo += monto;
        console.log(`Depósito realizado. Saldo: ${this.saldo}`);
    }

    retirar(monto: number): void {
        if (monto > this.saldo) {
            console.log("Fondos insuficientes");
        } else {
            this.saldo -= monto;
            console.log(`Retiro realizado. Saldo: ${this.saldo}`);
        }
    }

    abstract calcularInteres(): number;
}

class CuentaAhorros extends CuentaBancaria {
    calcularInteres(): number {
        return this.saldo * 0.05;
    }
}

class CuentaCorriente extends CuentaBancaria {
    calcularInteres(): number {
        return this.saldo * 0.02;
    }
}

class CuentaEmpresarial extends CuentaBancaria {
    calcularInteres(): number {
        return this.saldo * 0.08;
    }
}

const cuenta1 = new CuentaAhorros("Andrés", 1000);

cuenta1.depositar(500);
cuenta1.retirar(2000);

console.log("Interés:", cuenta1.calcularInteres());