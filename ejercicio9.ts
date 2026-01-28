// Ejercicio 9: Sistema de Gestión de Vehículos
export { };

console.log("\n========== EJERCICIO 9: Sistema de Gestión de Vehículos ==========\n");

// 1. Clases: Vehiculo, Coche, Motocicleta

// Clase base Vehiculo
class Vehiculo {
    marca: string;
    modelo: string;

    constructor(marca: string, modelo: string) {
        this.marca = marca;
        this.modelo = modelo;
    }

    public mostrarInfo(): string {
        return `Vehículo: ${this.marca} ${this.modelo}`;
    }
}

// Clase derivada Coche
class CocheVehiculo extends Vehiculo { // Usamos CocheVehiculo para evitar conflicto si 'Coche' ya existiera en otro ámbito
    tipoCombustible: string;

    constructor(marca: string, modelo: string, tipoCombustible: string) {
        super(marca, modelo);
        this.tipoCombustible = tipoCombustible;
    }

    public mostrarInfo(): string {
        return `${super.mostrarInfo()} - Combustible: ${this.tipoCombustible}`;
    }
}

// Clase derivada Motocicleta
class Motocicleta extends Vehiculo {
    cilindrada: number;

    constructor(marca: string, modelo: string, cilindrada: number) {
        super(marca, modelo);
        this.cilindrada = cilindrada;
    }

    public mostrarInfo(): string {
        return `${super.mostrarInfo()} - Cilindrada: ${this.cilindrada}cc`;
    }
}

// 2. Instanciación y métodos
console.log("--- Información de los vehículos ---");
const miCoche = new CocheVehiculo("Toyota", "Corolla", "Gasolina");
const miMoto = new Motocicleta("Yamaha", "R1", 1000);

console.log(miCoche.mostrarInfo());
console.log(miMoto.mostrarInfo());
