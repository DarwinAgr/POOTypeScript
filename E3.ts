class Cancion {
    titulo: string;
    genero: string;
    private autor: string;

    constructor(tituloParam: string, generoParam: string) {
        this.titulo = tituloParam;
        this.genero = generoParam;
        this.autor = "Desconocido"; 
    }

    getAutor(): string {
        return this.autor;
    }

    setAutor(autorParam: string): void {
        this.autor = autorParam;
    }

    mostrarDatos(): void {
        console.log("Titulo:", this.titulo);
        console.log("Genero:", this.genero);
        console.log("Autor:", this.autor,);
    }
}

const cancion1 = new Cancion("Descartable", "Rock(?)");
cancion1.setAutor("Wos");
cancion1.mostrarDatos();