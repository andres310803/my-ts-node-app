class Curso {
    titulo: string;
    instructor: string;
    duracion: number;

    constructor(titulo: string, instructor: string, duracion: number) {
        this.titulo = titulo;
        this.instructor = instructor;
        this.duracion = duracion;
    }

    mostrarCurso(): void {
        console.log(`Curso: ${this.titulo}`);
        console.log(`Instructor: ${this.instructor}`);
        console.log(`Duración: ${this.duracion} horas`);
    }
}

class CursoGratis extends Curso {
    obtenerAcceso(): void {
        console.log("Acceso gratuito");
    }
}

class CursoPago extends Curso {
    precio: number;

    constructor(titulo: string, instructor: string, duracion: number, precio: number) {
        super(titulo, instructor, duracion);
        this.precio = precio;
    }

    obtenerAcceso(): void {
        console.log(`Acceso pagando $${this.precio}`);
    }
}

class CursoPremium extends Curso {
    precio: number;

    constructor(titulo: string, instructor: string, duracion: number, precio: number) {
        super(titulo, instructor, duracion);
        this.precio = precio;
    }

    obtenerAcceso(): void {
        console.log(`Acceso premium por $${this.precio}`);
    }
}

const curso1 = new CursoGratis("HTML Básico", "Juan", 10);
curso1.mostrarCurso();
curso1.obtenerAcceso();

const curso2 = new CursoPago("TypeScript", "Ana", 20, 50);
curso2.mostrarCurso();
curso2.obtenerAcceso();

const curso3 = new CursoPremium("React Avanzado", "Luis", 30, 100);
curso3.mostrarCurso();
curso3.obtenerAcceso();