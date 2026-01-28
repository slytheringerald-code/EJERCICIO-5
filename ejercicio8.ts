// Ejercicio 8: Integramos contenidos - Animales

// Usamos export {} para tratar este archivo como un módulo y evitar conflictos de nombres
// con la clase Animal definida en 'todos_los_ejercicios.ts'
export { };

// 1. Clases: Animal, Mascota, MascotaExotica

// Clase base Animal
class Animal {
    nombre: string;
    tipo: string;

    constructor(nombre: string, tipo: string) {
        this.nombre = nombre;
        this.tipo = tipo;
    }

    public mostrarInfo(): string {
        return `Animal: ${this.nombre} (${this.tipo})`;
    }
}

// Clase derivada Mascota (extiende Animal)
class Mascota extends Animal {
    dueno: string;

    constructor(nombre: string, tipo: string, dueno: string) {
        super(nombre, tipo); // Llamada al constructor de la clase base
        this.dueno = dueno;
    }

    // Sobrescribimos o extendemos mostrarInfo
    public mostrarInfo(): string {
        return `${super.mostrarInfo()} - Dueño: ${this.dueno}`;
    }
}

// Clase derivada MascotaExotica (extiende Animal)
class MascotaExotica extends Animal {
    habitat: string;

    constructor(nombre: string, tipo: string, habitat: string) {
        super(nombre, tipo);
        this.habitat = habitat;
    }

    public mostrarInfo(): string {
        return `${super.mostrarInfo()} - Hábitat: ${this.habitat}`;
    }
}

// 2. Instanciación y métodos
console.log("========== EJERCICIO 8: Sistema de Gestión de Animales ==========\n");

const leon = new Animal("Simba", "León");
const perro = new Mascota("Max", "Perro", "Juan Pérez");
const iguana = new MascotaExotica("Drago", "Iguana", "Selva Tropical");

console.log("--- Información de los animales ---");
console.log(leon.mostrarInfo());
console.log(perro.mostrarInfo());
console.log(iguana.mostrarInfo());

// Array polimórfico para probar
console.log("\n--- Iterando lista de animales mixtos ---");
const animales: Animal[] = [leon, perro, iguana];

animales.forEach(animal => {
    console.log(animal.mostrarInfo());
});



