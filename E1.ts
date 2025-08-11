class CabeceraPagina {
    private titulo: string;
    private color: string;
    private fuente: string;
    private alineacion: "izquierda" | "centro" | "derecha";

    constructor(titulo: string, color: string, fuente: string) {
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
        this.alineacion = "centro"; 
    }

    ObtenerCabecera(): void {
        console.log("Título:",this.titulo);
        console.log("Color:", this.color);
        console.log("Fuente:", this.fuente);
    }
    
    ConfigurarAlineacion(alineacionParam: "izquierda" | "centro" | "derecha"): void {
        this.alineacion = alineacionParam;
    }

    MostrarDatos():void{
        console.log("Título:",this.titulo);
        console.log("Color:", this.color);
        console.log("Fuente:", this.fuente);
        console.log("Alineacion:", this.alineacion);
    }
}

const cabecera1 = new CabeceraPagina("TypeScript", "Negro", "arial");
cabecera1.ConfigurarAlineacion("derecha");
cabecera1.ObtenerCabecera();
cabecera1.MostrarDatos();