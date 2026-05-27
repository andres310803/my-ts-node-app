abstract class Animal {
    nombre: string;
    edad: number;

    constructor(nombre: string, edad: number) {
        this.nombre = nombre;
        this.edad = edad;
    }

    comer(): void {
        console.log(`${this.nombre} está comiendo`);
    }

    abstract hacerSonido(): void;
}

class Perro extends Animal {
    hacerSonido(): void {
        console.log("El perro dice: Guau");
    }
}

class Gato extends Animal {
    hacerSonido(): void {
        console.log("El gato dice: Miau");
    }
}

class Leon extends Animal {
    hacerSonido(): void {
        console.log("El león ruge");
    }
}

class Elefante extends Animal {
    hacerSonido(): void {
        console.log("El elefante hace: Prrr");
    }
}

const perro = new Perro("Max", 3);
const gato = new Gato("Michi", 2);
const leon = new Leon("Simba", 5);
const elefante = new Elefante("Dumbo", 10);

perro.comer();
perro.hacerSonido();

gato.comer();
gato.hacerSonido();

leon.comer();
leon.hacerSonido();

elefante.comer();
elefante.hacerSonido();