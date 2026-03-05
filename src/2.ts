import * as readline from "readline";

class Estudiante {

    private nombre: string;
    private edad: number;
    private nota: number;
    private carrera: string;

    constructor(nombre: string, edad: number, nota: number, carrera: string) {
        this.nombre = nombre;
        this.edad = edad;
        this.nota = nota;
        this.carrera = carrera;
    }

    estadoAcademico(): string {
        if (this.nota >= 6) {
            return "Aprobado";
        } else {
            return "Reprobado";
        }
    }

    esMayorDeEdad(): boolean {
        return this.edad >= 18;
    }

    mostrarInformacion(): void {
        console.log("\nNombre:", this.nombre);
        console.log("Edad:", this.edad);
        console.log("Carrera:", this.carrera);
        console.log("Nota:", this.nota);
        console.log("Estado académico:", this.estadoAcademico());
        console.log("Mayor de edad:", this.esMayorDeEdad() ? "Sí" : "No");
    }
}

class RegistroEstudiantes {

    private rl: readline.Interface;
    private estudiantes: Estudiante[] = [];
    private contador: number = 0;

    private nombre: string = "";
    private edad: number = 0;
    private nota: number = 0;
    private carrera: string = "";

    constructor() {
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    iniciar(): void {
        this.pedirNombre();
    }

    pedirNombre(): void {
        this.rl.question("\nIngrese el nombre del estudiante: ", (respuesta: string) => {
            this.nombre = respuesta;
            this.pedirEdad();
        });
    }

    pedirEdad(): void {
        this.rl.question("Ingrese la edad: ", (respuesta: string) => {
            const edad = Number(respuesta);

            if (edad <= 0) {
                console.log("Edad inválida.");
                return this.pedirEdad();
            }

            this.edad = edad;
            this.pedirNota();
        });
    }

    pedirNota(): void {
        this.rl.question("Ingrese la nota (0 - 10): ", (respuesta: string) => {
            const nota = Number(respuesta);

            if (nota < 0 || nota > 10) {
                console.log("Nota inválida.");
                return this.pedirNota();
            }

            this.nota = nota;
            this.pedirCarrera();
        });
    }

    pedirCarrera(): void {
        this.rl.question("Ingrese la carrera: ", (respuesta: string) => {
            this.carrera = respuesta;

            const estudiante = new Estudiante(
                this.nombre,
                this.edad,
                this.nota,
                this.carrera
            );

            this.estudiantes.push(estudiante);
            this.contador++;

            if (this.contador < 3) {
                this.pedirNombre();
            } else {
                this.mostrarEstudiantes();
                this.cerrar();
            }
        });
    }

    mostrarEstudiantes(): void {
        console.log("\n--- LISTA DE ESTUDIANTES ---");

        for (let estudiante of this.estudiantes) {
            estudiante.mostrarInformacion();
        }
    }

    cerrar(): void {
        this.rl.close();
    }
}

const app = new RegistroEstudiantes();
app.iniciar();