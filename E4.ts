class Cuenta {
    private nombre: string;
    private cantidad: number;
    private tipoCuenta: string;
    private numeroCuenta: string;

    constructor(nombreParam: string, cantidadParam: number, tipoParam: string, numeroParam: string) {
        this.nombre = nombreParam;
        this.cantidad = cantidadParam;
        this.tipoCuenta = tipoParam;
        this.numeroCuenta = numeroParam;
    }

    depositar(monto: number): void {
        if (monto < 5) {
            console.log("El depósito debe ser mayor a $5.00");
            return
        } 

        this.cantidad += monto;
        console.log(`Depósito exitoso: $${monto}. Saldo actual: $${this.cantidad}`);
    }

    retirar(valor: number): void {
        if (this.cantidad <= 0) {
            console.log("No hay saldo disponible en la cuenta");
        } else if (valor < 5) {
            console.log("No se pueden retirar menos de $5.00");
        } else if (valor > this.cantidad) {
            console.log("Fondos insuficientes");
        } else {
            this.cantidad -= valor;
            console.log(`Retiro exitoso: $${valor}.00 Saldo restante: $${this.cantidad}`);
        }
    }

    mostrarDatos(): void {
        console.log("Nombre:", this.nombre);
        console.log("Tipo de cuenta:",this.tipoCuenta);
        console.log("Número de cuenta:",this.numeroCuenta);
    }
}

const cuenta1 = new Cuenta("Darwin Aguilar", 100, "Ahorro", "1234567890");
cuenta1.depositar(4); 
cuenta1.retirar(20);
cuenta1.mostrarDatos();