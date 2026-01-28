// ============================================================
// TODOS LOS EJERCICIOS EN UN SOLO ARCHIVO
// ============================================================

// ============================================================
// EJERCICIO 1: Operaciones básicas con Arrays
// ============================================================
console.log("\n========== EJERCICIO 1: Operaciones básicas con Arrays ==========\n");

// 1. Declarar un array de números
let numeros: number[] = [5, 10, 15, 20, 25];

// 2. Imprimir el tercer elemento del array
console.log("Tercer elemento del array:", numeros[2]);

// 3. Añadir el número 30 al final del array
numeros.push(30);

// 4. Eliminar el primer número del array
numeros.shift();

// 5. Mostrar por consola la longitud actual del array
console.log("Longitud actual del array:", numeros.length);
console.log("Array final:", numeros);

// ============================================================
// EJERCICIO 2: Creación de Objetos y Atributos
// ============================================================
console.log("\n========== EJERCICIO 2: Creación de Objetos y Atributos ==========\n");

// 1. Definir una interfaz para un libro
interface LibroInterfaz {
  titulo: string;
  autor: string;
  anioPUblicacion: number;
}

// 2. Crear una instancia de un libro
const miLibroEj2: LibroInterfaz = {
  titulo: "Cien años de soledad",
  autor: "Gabriel García Márquez",
  anioPUblicacion: 1967
};

// 3. Mostrar las propiedades en consola
console.log("--- Información del Libro ---");
console.log("Título:", miLibroEj2.titulo);
console.log("Autor:", miLibroEj2.autor);
console.log("Año de publicación:", miLibroEj2.anioPUblicacion);
console.log("Objeto completo:", miLibroEj2);

// ============================================================
// EJERCICIO 3: Métodos en Objetos
// ============================================================
console.log("\n========== EJERCICIO 3: Métodos en Objetos ==========\n");

// 1. Definir una clase Libro con un método descripcion()
class Libro {
  titulo: string;
  autor: string;
  anioPUblicacion: number;

  // Constructor
  constructor(titulo: string, autor: string, anioPUblicacion: number) {
    this.titulo = titulo;
    this.autor = autor;
    this.anioPUblicacion = anioPUblicacion;
  }

  // Método que devuelve una descripción del libro
  descripcion(): string {
    return `"${this.titulo}" escrito por ${this.autor} en el año ${this.anioPUblicacion}`;
  }
}

// 2. Crear instancias y mostrar resultados
const miLibro = new Libro("Cien años de soledad", "Gabriel García Márquez", 1967);
const otroLibro = new Libro("Don Quijote", "Miguel de Cervantes", 1605);

console.log("--- Descripción del primer libro ---");
console.log(miLibro.descripcion());

console.log("\n--- Descripción del segundo libro ---");
console.log(otroLibro.descripcion());

// ============================================================
// EJERCICIO 4: Clases y Objetos
// ============================================================
console.log("\n========== EJERCICIO 4: Clases y Objetos ==========\n");

// 1. Definir la clase Animal con propiedades y método
class Animal {
  nombre: string;
  tipo: string;

  // Constructor
  constructor(nombre: string, tipo: string) {
    this.nombre = nombre;
    this.tipo = tipo;
  }

  // Método hacerSonido
  hacerSonido(): string {
    let sonido: string;

    switch (this.tipo.toLowerCase()) {
      case "perro":
        sonido = "¡Guau guau!";
        break;
      case "gato":
        sonido = "¡Miau!";
        break;
      case "pájaro":
        sonido = "¡Pío pío!";
        break;
      case "vaca":
        sonido = "¡Muuu!";
        break;
      default:
        sonido = "Sonido desconocido";
    }

    return `${this.nombre} el ${this.tipo} hace: ${sonido}`;
  }

  // Método adicional para obtener información del animal
  obtenerInfo(): string {
    return `Animal: ${this.nombre}, Tipo: ${this.tipo}`;
  }
}

// 2. Crear instancias de la clase Animal y llamar al método
const animal1 = new Animal("Rex", "perro");
const animal2 = new Animal("Pelusa", "gato");
const animal3 = new Animal("Tweety", "pájaro");
const animal4 = new Animal("Bessie", "vaca");

console.log("--- Ejemplos de Animales ---\n");
console.log(animal1.obtenerInfo());
console.log(animal1.hacerSonido());

console.log("\n" + animal2.obtenerInfo());
console.log(animal2.hacerSonido());

console.log("\n" + animal3.obtenerInfo());
console.log(animal3.hacerSonido());

console.log("\n" + animal4.obtenerInfo());
console.log(animal4.hacerSonido());

console.log("\n========== FIN DE TODOS LOS EJERCICIOS ==========\n");

// ============================================================
// EJERCICIO 5: Interfaz
// ============================================================
console.log("\n========== EJERCICIO 5: Interfaz ==========\n");

// 1. Define una interfaz llamada IPersona
interface IPersona {
  nombre: string;
  edad: number;
  presentarse(): string;
}

// 2. Crea una clase llamada Persona que implemente esta interfaz
class Persona implements IPersona {
  nombre: string;
  edad: number;

  constructor(nombre: string, edad: number) {
    this.nombre = nombre;
    this.edad = edad;
  }

  presentarse(): string {
    return `Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`;
  }
}

// Ejemplo de uso
const persona = new Persona("Carlos", 28);
console.log("--- Ejemplo de Persona ---");
console.log(persona.presentarse());

console.log("\n========== FIN DE TODOS LOS EJERCICIOS ==========\n");

// ============================================================
// EJERCICIO 6: Uso de this
// ============================================================
console.log("\n========== EJERCICIO 6: Uso de this ==========\n");

// 1. Crea una clase llamada Mariposa con propiedades nombre y color
class Mariposa {
  nombre: string;
  color: string;

  constructor(nombre: string, color: string) {
    this.nombre = nombre;
    this.color = color;
  }

  // Método volar() que usa this para referirse a las propiedades
  volar(): void {
    console.log(`La mariposa ${this.nombre} de color ${this.color} está volando.`);
  }
}

// 2. Crea una instancia de la clase y llama al método
const mariposa = new Mariposa("Monarca", "naranja");
const mariposa2 = new Mariposa("Morpho", "azul");

console.log("--- Vuelo de mariposas ---");
mariposa.volar();
mariposa2.volar();

console.log("\n========== FIN DE TODOS LOS EJERCICIOS ==========\n");

// ============================================================
// EJERCICIO 7: Modificadores de Acceso
// ============================================================
console.log("\n========== EJERCICIO 7: Modificadores de Acceso ==========\n");

// 1. Define una clase Coche con propiedades marca, modelo (públicas) y precio (privada)
class Coche {
  public marca: string;
  public modelo: string;
  private precio: number;

  constructor(marca: string, modelo: string, precio: number) {
    this.marca = marca;
    this.modelo = modelo;
    this.precio = precio;
  }

  // 2. Implementa un método para mostrar la información del coche
  public mostrarInformacion(): void {
    console.log(`Coche: ${this.marca} ${this.modelo}`);
    // No accedemos a 'precio' aquí directamente para cumplir con el enunciado estricto
    // aunque dentro de la clase sí podríamos hacerlo.
  }

  // Método opcional para demostrar que el precio existe pero es privado
  public obtenerPrecio(): string {
    return `El precio es confidencial (Internamente es: ${this.precio})`;
  }
}

// Crear instancia
const miCoche = new Coche("Toyota", "Corolla", 25000);

console.log("--- Información del Coche ---");
// Acceso directo a propiedades públicas permitido
console.log(`Marca directa: ${miCoche.marca}`);

// Llamada al método
miCoche.mostrarInformacion();

// miCoche.precio // Esto daría error de compilación porque es privado
// console.log(miCoche.obtenerPrecio());

