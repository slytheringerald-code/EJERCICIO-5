// Ejercicio 10: Registro de Estudiantes
export { };

console.log("\n========== EJERCICIO 10: Registro de Estudiantes ==========\n");

// 1. Clase Estudiante
class Estudiante {
    nombre: string;
    edad: number;
    curso: string;

    constructor(nombre: string, edad: number, curso: string) {
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
    }

    public mostrarInfo(): string {
        return `Estudiante: ${this.nombre}, Edad: ${this.edad}, Curso: ${this.curso}`;
    }
}

// 2. Clase RegistroEstudiantes
class RegistroEstudiantes {
    private estudiantes: Estudiante[];

    constructor() {
        this.estudiantes = [];
    }

    public agregarEstudiante(estudiante: Estudiante): void {
        this.estudiantes.push(estudiante);
        console.log(`Estudiante ${estudiante.nombre} añadido correctamente.`);
    }

    public mostrarTodos(): void {
        console.log("--- Lista de Estudiantes Registrados ---");
        if (this.estudiantes.length === 0) {
            console.log("No hay estudiantes registrados.");
        } else {
            this.estudiantes.forEach(est => {
                console.log(est.mostrarInfo());
            });
        }
    }
}

// 3. Ejemplo de uso
const registro = new RegistroEstudiantes();

const est1 = new Estudiante("Ana López", 20, "Matemáticas");
const est2 = new Estudiante("Luis García", 22, "Historia");
const est3 = new Estudiante("María Rodriguez", 19, "Física");

registro.agregarEstudiante(est1);
registro.agregarEstudiante(est2);
registro.agregarEstudiante(est3);

console.log("");
registro.mostrarTodos();
