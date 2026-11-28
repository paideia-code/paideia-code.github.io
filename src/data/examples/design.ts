// Variantes del mismo ejemplo. Los fragmentos Java utilizan Java 17 o posterior.
export type CodePair = {java: string; typescript: string};

export const doubleDispatchExample: CodePair = {
  java: `interface Leccion {
  String aceptar(Resumen resumen);
}

interface Resumen {
  String video(LeccionVideo leccion);
  String texto(LeccionTexto leccion);
}

record LeccionVideo(int minutos) implements Leccion {
  public String aceptar(Resumen resumen) {
    return resumen.video(this);
  }
}

record LeccionTexto(int palabras) implements Leccion {
  public String aceptar(Resumen resumen) {
    return resumen.texto(this);
  }
}

class ResumenBreve implements Resumen {
  public String video(LeccionVideo leccion) {
    return leccion.minutos() + " min";
  }

  public String texto(LeccionTexto leccion) {
    return leccion.palabras() + " palabras";
  }
}

class ResumenDetallado implements Resumen {
  public String video(LeccionVideo leccion) {
    return "Material audiovisual: " + leccion.minutos() + " min";
  }

  public String texto(LeccionTexto leccion) {
    return "Material escrito: " + leccion.palabras() + " palabras";
  }
}

class Ejemplo {
  public static void main(String[] args) {
    Leccion leccion = new LeccionVideo(12);
    Resumen resumen = new ResumenDetallado();
    String resultado = leccion.aceptar(resumen);
    System.out.println(resultado);
    // Material audiovisual: 12 min
  }
}`,
  typescript: `interface Leccion {
  aceptar(resumen: Resumen): string;
}

interface Resumen {
  video(leccion: LeccionVideo): string;
  texto(leccion: LeccionTexto): string;
}

class LeccionVideo implements Leccion {
  constructor(readonly minutos: number) {}

  aceptar(resumen: Resumen): string {
    return resumen.video(this);
  }
}

class LeccionTexto implements Leccion {
  constructor(readonly palabras: number) {}

  aceptar(resumen: Resumen): string {
    return resumen.texto(this);
  }
}

class ResumenBreve implements Resumen {
  video(leccion: LeccionVideo): string {
    return leccion.minutos + ' min';
  }

  texto(leccion: LeccionTexto): string {
    return leccion.palabras + ' palabras';
  }
}

class ResumenDetallado implements Resumen {
  video(leccion: LeccionVideo): string {
    return 'Material audiovisual: ' + leccion.minutos + ' min';
  }

  texto(leccion: LeccionTexto): string {
    return 'Material escrito: ' + leccion.palabras + ' palabras';
  }
}

const leccion: Leccion = new LeccionVideo(12);
const resumen: Resumen = new ResumenDetallado();

const resultado = leccion.aceptar(resumen);
// Material audiovisual: 12 min`,
};

export const immutabilityExample: CodePair = {
  java: `record DatosCertificado(String alumno, String curso) {}

class Ejemplo {
  static DatosCertificado crearDatos(String alumno, String curso) {
    return new DatosCertificado(alumno, curso);
  }

  static DatosCertificado corregirNombre(
    DatosCertificado anterior,
    String alumno
  ) {
    return crearDatos(alumno, anterior.curso());
  }

  public static void main(String[] args) {
    var original = crearDatos("Ana Perez", "Arquitectura");
    var corregido = corregirNombre(original, "Ana Pérez");
    // original conserva Ana Perez; corregido contiene Ana Pérez.
  }
}`,
  typescript: `type DatosCertificado = Readonly<{
  alumno: string;
  curso: string;
}>;

function crearDatos(
  alumno: string,
  curso: string,
): DatosCertificado {
  return Object.freeze({alumno, curso});
}

function corregirNombre(
  anterior: DatosCertificado,
  alumno: string,
): DatosCertificado {
  return crearDatos(alumno, anterior.curso);
}

const original = crearDatos('Ana Perez', 'Arquitectura');
const corregido = corregirNombre(original, 'Ana Pérez');
// original conserva Ana Perez; corregido contiene Ana Pérez.`,
};

export const dependencyInjectionExample: CodePair = {
  java: `import java.util.concurrent.CompletableFuture;

record Aviso(String inscripcionId, String destinatario) {}
record Aceptacion(String referencia) {}

interface CanalAvisos {
  CompletableFuture<Aceptacion> aceptar(Aviso aviso);
}

class ProcesadorAvisos {
  private final CanalAvisos canal;

  ProcesadorAvisos(CanalAvisos canal) {
    this.canal = canal;
  }

  CompletableFuture<Aceptacion> solicitarEnvio(Aviso aviso) {
    return canal.aceptar(aviso);
  }
}`,
  typescript: `type Aviso = {
  inscripcionId: string;
  destinatario: string;
};

type Aceptacion = {
  referencia: string;
};

interface CanalAvisos {
  aceptar(aviso: Aviso): Promise<Aceptacion>;
}

class ProcesadorAvisos {
  constructor(private readonly canal: CanalAvisos) {}

  solicitarEnvio(aviso: Aviso): Promise<Aceptacion> {
    return this.canal.aceptar(aviso);
  }
}`,
};

export const encapsulationExample: CodePair = {
  java: `import java.util.ArrayList;
import java.util.List;

class Curso {
  private final List<String> lecciones = new ArrayList<>();
  private boolean publicado;

  void agregarLeccion(String titulo) {
    lecciones.add(titulo);
  }

  List<String> listarLecciones() {
    return List.copyOf(lecciones);
  }

  void publicar() {
    if (lecciones.size() < 2) {
      throw new IllegalStateException("Se requieren dos lecciones");
    }
    publicado = true;
  }

  boolean estaPublicado() {
    return publicado;
  }
}`,
  typescript: `class Curso {
  private readonly lecciones: string[] = [];
  private publicado = false;

  agregarLeccion(titulo: string): void {
    this.lecciones.push(titulo);
  }

  listarLecciones(): readonly string[] {
    return [...this.lecciones];
  }

  publicar(): void {
    if (this.lecciones.length < 2) {
      throw new Error('Se requieren dos lecciones');
    }
    this.publicado = true;
  }

  estaPublicado(): boolean {
    return this.publicado;
  }
}`,
};

export const enrollmentTransactionExample: CodePair = {
  java: `import java.util.function.Consumer;

interface Transaccion {
  boolean reservarCupoSiDisponible(long cursoId);
  void guardarInscripcion(long alumnoId, long cursoId);
  void guardarAvisoPendiente(long alumnoId, long cursoId);
}

interface UnidadDeTrabajo {
  void ejecutar(Consumer<Transaccion> trabajo);
}

class Inscripciones {
  static void inscribir(
    long alumnoId,
    long cursoId,
    UnidadDeTrabajo unidad
  ) {
    unidad.ejecutar(tx -> {
      if (!tx.reservarCupoSiDisponible(cursoId)) {
        throw new IllegalStateException("Sin cupos");
      }
      tx.guardarInscripcion(alumnoId, cursoId);
      tx.guardarAvisoPendiente(alumnoId, cursoId);
    });
  }
}`,
  typescript: `interface Transaccion {
  reservarCupoSiDisponible(cursoId: number): Promise<boolean>;
  guardarInscripcion(alumnoId: number, cursoId: number): Promise<void>;
  guardarAvisoPendiente(alumnoId: number, cursoId: number): Promise<void>;
}

type EjecutarTransaccion = (
  trabajo: (tx: Transaccion) => Promise<void>,
) => Promise<void>;

async function inscribir(
  alumnoId: number,
  cursoId: number,
  ejecutarTransaccion: EjecutarTransaccion,
): Promise<void> {
  await ejecutarTransaccion(async tx => {
    if (!await tx.reservarCupoSiDisponible(cursoId)) {
      throw new Error('Sin cupos');
    }
    await tx.guardarInscripcion(alumnoId, cursoId);
    await tx.guardarAvisoPendiente(alumnoId, cursoId);
  });
}`,
};

