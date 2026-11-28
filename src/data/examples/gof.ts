// Ejemplos de los patrones GoF sobre la plataforma de cursos.
// Java 17 o posterior y TypeScript 5.
import type {CodePair} from './design';

export const factoryMethodExample: CodePair = {
  java: `interface Generador {
  byte[] escribir(List<FilaProgreso> filas);
}

abstract class Exportador {
  // Algoritmo común: no conoce ninguna clase concreta de generador.
  public final byte[] exportar(Curso curso) {
    List<FilaProgreso> filas = curso.progresoOrdenadoPorEstudiante();
    Generador generador = crearGenerador();
    return generador.escribir(filas);
  }

  // Factory Method: cada subclase decide qué generador crear.
  protected abstract Generador crearGenerador();
}

class ExportadorPdf extends Exportador {
  protected Generador crearGenerador() {
    return new GeneradorPdf();
  }
}

class ExportadorCsv extends Exportador {
  protected Generador crearGenerador() {
    return new GeneradorCsv(';');
  }
}`,
  typescript: `interface Generador {
  escribir(filas: FilaProgreso[]): Uint8Array;
}

abstract class Exportador {
  // Algoritmo común: no conoce ninguna clase concreta de generador.
  exportar(curso: Curso): Uint8Array {
    const filas = curso.progresoOrdenadoPorEstudiante();
    const generador = this.crearGenerador();
    return generador.escribir(filas);
  }

  // Factory Method: cada subclase decide qué generador crear.
  protected abstract crearGenerador(): Generador;
}

class ExportadorPdf extends Exportador {
  protected crearGenerador(): Generador {
    return new GeneradorPdf();
  }
}

class ExportadorCsv extends Exportador {
  protected crearGenerador(): Generador {
    return new GeneradorCsv(';');
  }
}`,
};

export const abstractFactoryExample: CodePair = {
  java: `interface FabricaMarca {
  Certificado crearCertificado(Estudiante e, Curso c);
  Correo crearCorreoBienvenida(Estudiante e);
}

class FabricaUniversidadAndes implements FabricaMarca {
  public Certificado crearCertificado(Estudiante e, Curso c) {
    return new CertificadoAndes(e, c, Firma.rectoria());
  }
  public Correo crearCorreoBienvenida(Estudiante e) {
    return new CorreoAndes(e);
  }
}

class Emision {
  private final FabricaMarca fabrica;

  Emision(FabricaMarca fabrica) {
    this.fabrica = fabrica;
  }

  void completarCurso(Estudiante e, Curso c) {
    // Las dos piezas salen de la misma familia.
    Certificado certificado = fabrica.crearCertificado(e, c);
    Correo correo = fabrica.crearCorreoBienvenida(e);
    certificado.guardar();
    correo.enviar();
  }
}`,
  typescript: `interface FabricaMarca {
  crearCertificado(e: Estudiante, c: Curso): Certificado;
  crearCorreoBienvenida(e: Estudiante): Correo;
}

class FabricaUniversidadAndes implements FabricaMarca {
  crearCertificado(e: Estudiante, c: Curso): Certificado {
    return new CertificadoAndes(e, c, Firma.rectoria());
  }
  crearCorreoBienvenida(e: Estudiante): Correo {
    return new CorreoAndes(e);
  }
}

class Emision {
  constructor(private readonly fabrica: FabricaMarca) {}

  completarCurso(e: Estudiante, c: Curso): void {
    // Las dos piezas salen de la misma familia.
    const certificado = this.fabrica.crearCertificado(e, c);
    const correo = this.fabrica.crearCorreoBienvenida(e);
    certificado.guardar();
    correo.enviar();
  }
}`,
};

export const builderExample: CodePair = {
  java: `final class Curso {
  private final String titulo;
  private final Profesor profesor;
  private final int cupo;
  private final boolean certificado;

  private Curso(Builder b) {
    this.titulo = b.titulo;
    this.profesor = b.profesor;
    this.cupo = b.cupo;
    this.certificado = b.certificado;
  }

  static Builder builder() { return new Builder(); }

  static final class Builder {
    private String titulo;
    private Profesor profesor;
    private int cupo = 30;            // valor por defecto explícito
    private boolean certificado = false;

    Builder titulo(String t) { this.titulo = t; return this; }
    Builder profesor(Profesor p) { this.profesor = p; return this; }
    Builder cupo(int n) { this.cupo = n; return this; }
    Builder conCertificado() { this.certificado = true; return this; }

    Curso build() {
      if (titulo == null || profesor == null) {
        throw new IllegalStateException("Un curso necesita título y profesor");
      }
      if (cupo <= 0) throw new IllegalStateException("El cupo debe ser positivo");
      return new Curso(this);
    }
  }
}

Curso curso = Curso.builder()
    .titulo("Diseño de software")
    .profesor(profesora)
    .cupo(40)
    .conCertificado()
    .build();`,
  typescript: `class Curso {
  private constructor(
    readonly titulo: string,
    readonly profesor: Profesor,
    readonly cupo: number,
    readonly certificado: boolean,
  ) {}

  static builder(): CursoBuilder {
    return new CursoBuilder((t, p, c, cert) => new Curso(t, p, c, cert));
  }
}

class CursoBuilder {
  private titulo?: string;
  private profesor?: Profesor;
  private cupo = 30;            // valor por defecto explícito
  private certificado = false;

  constructor(
    private readonly crear: (t: string, p: Profesor, c: number, cert: boolean) => Curso,
  ) {}

  conTitulo(t: string): this { this.titulo = t; return this; }
  conProfesor(p: Profesor): this { this.profesor = p; return this; }
  conCupo(n: number): this { this.cupo = n; return this; }
  conCertificado(): this { this.certificado = true; return this; }

  build(): Curso {
    if (!this.titulo || !this.profesor) {
      throw new Error('Un curso necesita título y profesor');
    }
    if (this.cupo <= 0) throw new Error('El cupo debe ser positivo');
    return this.crear(this.titulo, this.profesor, this.cupo, this.certificado);
  }
}

const curso = Curso.builder()
  .conTitulo('Diseño de software')
  .conProfesor(profesora)
  .conCupo(40)
  .conCertificado()
  .build();`,
};

export const prototypeExample: CodePair = {
  java: `interface PlantillaCurso {
  PlantillaCurso clonar();
}

final class CursoSemanal implements PlantillaCurso {
  private String titulo;
  private final List<Modulo> modulos;
  private final Rubrica rubrica;            // inmutable: se puede compartir

  CursoSemanal(String titulo, List<Modulo> modulos, Rubrica rubrica) {
    this.titulo = titulo;
    this.modulos = modulos;
    this.rubrica = rubrica;
  }

  public CursoSemanal clonar() {
    // Copia profunda de lo mutable: cada módulo es un objeto nuevo.
    List<Modulo> copia = modulos.stream().map(Modulo::copiar).toList();
    return new CursoSemanal(titulo, new ArrayList<>(copia), rubrica);
  }

  void renombrar(String nuevo) { this.titulo = nuevo; }
}

class Catalogo {
  private final Map<String, PlantillaCurso> plantillas = new HashMap<>();

  void registrar(String nombre, PlantillaCurso p) { plantillas.put(nombre, p); }

  PlantillaCurso nuevoDesde(String nombre) {
    return plantillas.get(nombre).clonar();
  }
}`,
  typescript: `interface PlantillaCurso {
  clonar(): PlantillaCurso;
}

class CursoSemanal implements PlantillaCurso {
  constructor(
    public titulo: string,
    private readonly modulos: Modulo[],
    private readonly rubrica: Rubrica,     // inmutable: se puede compartir
  ) {}

  clonar(): CursoSemanal {
    // Copia profunda de lo mutable: cada módulo es un objeto nuevo.
    const copia = this.modulos.map(m => m.copiar());
    return new CursoSemanal(this.titulo, copia, this.rubrica);
  }
}

class Catalogo {
  private readonly plantillas = new Map<string, PlantillaCurso>();

  registrar(nombre: string, p: PlantillaCurso): void {
    this.plantillas.set(nombre, p);
  }

  nuevoDesde(nombre: string): PlantillaCurso {
    const plantilla = this.plantillas.get(nombre);
    if (!plantilla) throw new Error('Plantilla desconocida: ' + nombre);
    return plantilla.clonar();
  }
}`,
};

export const singletonExample: CodePair = {
  java: `// 1) Singleton clásico: unicidad + acceso global.
final class Configuracion {
  private static final Configuracion INSTANCIA = new Configuracion();
  private final Properties valores;

  private Configuracion() {
    this.valores = cargarDesdeArchivo("app.properties");
  }

  static Configuracion obtener() { return INSTANCIA; }

  String valor(String clave) { return valores.getProperty(clave); }
}

class ServicioCorreo {
  void enviar(Correo c) {
    // Dependencia oculta: no aparece en el constructor.
    String clave = Configuracion.obtener().valor("correo.clave");
  }
}

// 2) Alternativa preferida: una instancia, pero explícita.
class ServicioCorreoExplicito {
  private final Configuracion config;

  ServicioCorreoExplicito(Configuracion config) { this.config = config; }
}
// En el arranque: new ServicioCorreoExplicito(configuracionCargadaUnaVez);`,
  typescript: `// 1) Singleton clásico: unicidad + acceso global.
class Configuracion {
  private static instancia?: Configuracion;

  private constructor(private readonly valores: Record<string, string>) {}

  static obtener(): Configuracion {
    if (!Configuracion.instancia) {
      Configuracion.instancia = new Configuracion(cargarDesdeArchivo('app.json'));
    }
    return Configuracion.instancia;
  }

  valor(clave: string): string | undefined { return this.valores[clave]; }
}

// En módulos ES, exportar una instancia ya da unicidad por módulo:
export const configuracion = Configuracion.obtener();

// 2) Alternativa preferida: una instancia, pero explícita.
class ServicioCorreo {
  constructor(private readonly config: Configuracion) {}
}
// En el arranque: new ServicioCorreo(configuracion);`,
};

export const adapterExample: CodePair = {
  java: `interface PasarelaPago {
  Recibo cobrar(Dinero monto, String referencia);
}

class AdaptadorProveedorPagos implements PasarelaPago {
  private final ProveedorSdk sdk;

  AdaptadorProveedorPagos(ProveedorSdk sdk) { this.sdk = sdk; }

  public Recibo cobrar(Dinero monto, String referencia) {
    try {
      Charge cargo = sdk.createCharge(
          monto.enCentavos(),
          monto.moneda().codigo(),
          Map.of("reference", referencia));
      return new Recibo(cargo.id(), monto);
    } catch (CardDeclinedException e) {
      throw new PagoRechazado("La tarjeta fue rechazada");
    }
  }
}`,
  typescript: `interface PasarelaPago {
  cobrar(monto: Dinero, referencia: string): Promise<Recibo>;
}

class AdaptadorProveedorPagos implements PasarelaPago {
  constructor(private readonly sdk: ProveedorSdk) {}

  async cobrar(monto: Dinero, referencia: string): Promise<Recibo> {
    try {
      const cargo = await this.sdk.createCharge({
        amountInCents: monto.enCentavos(),
        currency: monto.moneda.codigo,
        metadata: { reference: referencia },
      });
      return new Recibo(cargo.id, monto);
    } catch (e) {
      if (e instanceof CardDeclinedError) {
        throw new PagoRechazado('La tarjeta fue rechazada');
      }
      throw e;
    }
  }
}`,
};

export const bridgeExample: CodePair = {
  java: `interface Canal {
  void entregar(Contacto destino, String asunto, String cuerpo);
}

class CanalCorreo implements Canal {
  public void entregar(Contacto d, String asunto, String cuerpo) {
    servidorSmtp.enviar(d.correo(), asunto, cuerpo);
  }
}

class CanalSms implements Canal {
  public void entregar(Contacto d, String asunto, String cuerpo) {
    proveedorSms.enviar(d.telefono(), asunto + ": " + cuerpo);
  }
}

abstract class Aviso {
  protected final Canal canal;
  protected Aviso(Canal canal) { this.canal = canal; }
  abstract void enviar(Estudiante e);
}

class Recordatorio extends Aviso {
  private final Clase clase;
  Recordatorio(Canal canal, Clase clase) { super(canal); this.clase = clase; }

  void enviar(Estudiante e) {
    canal.entregar(e.contacto(), "Clase mañana",
        clase.titulo() + " empieza a las " + clase.horaInicio());
  }
}

new Recordatorio(new CanalSms(), clase).enviar(ana);`,
  typescript: `interface Canal {
  entregar(destino: Contacto, asunto: string, cuerpo: string): Promise<void>;
}

class CanalCorreo implements Canal {
  async entregar(d: Contacto, asunto: string, cuerpo: string) {
    await servidorSmtp.enviar(d.correo, asunto, cuerpo);
  }
}

class CanalSms implements Canal {
  async entregar(d: Contacto, asunto: string, cuerpo: string) {
    await proveedorSms.enviar(d.telefono, asunto + ': ' + cuerpo);
  }
}

abstract class Aviso {
  constructor(protected readonly canal: Canal) {}
  abstract enviar(e: Estudiante): Promise<void>;
}

class Recordatorio extends Aviso {
  constructor(canal: Canal, private readonly clase: Clase) { super(canal); }

  enviar(e: Estudiante) {
    return this.canal.entregar(e.contacto, 'Clase mañana',
      this.clase.titulo + ' empieza a las ' + this.clase.horaInicio);
  }
}

await new Recordatorio(new CanalSms(), clase).enviar(ana);`,
};

export const compositeExample: CodePair = {
  java: `interface Contenido {
  int duracionMinutos();
  boolean publicado();
}

record Leccion(String titulo, int minutos, boolean publicada) implements Contenido {
  public int duracionMinutos() { return minutos; }
  public boolean publicado() { return publicada; }
}

final class Modulo implements Contenido {
  private final String titulo;
  private final List<Contenido> hijos = new ArrayList<>();

  Modulo(String titulo) { this.titulo = titulo; }

  Modulo agregar(Contenido c) { hijos.add(c); return this; }

  public int duracionMinutos() {
    return hijos.stream().mapToInt(Contenido::duracionMinutos).sum();
  }

  public boolean publicado() {
    return !hijos.isEmpty() && hijos.stream().allMatch(Contenido::publicado);
  }
}

Modulo curso = new Modulo("Diseño de software")
    .agregar(new Leccion("Bienvenida", 5, true))
    .agregar(new Modulo("Patrones")
        .agregar(new Leccion("Composite", 20, true))
        .agregar(new Leccion("Visitor", 25, false)));

curso.duracionMinutos();  // 50
curso.publicado();        // false`,
  typescript: `interface Contenido {
  duracionMinutos(): number;
  publicado(): boolean;
}

class Leccion implements Contenido {
  constructor(
    readonly titulo: string,
    private readonly minutos: number,
    private readonly publicada: boolean,
  ) {}
  duracionMinutos() { return this.minutos; }
  publicado() { return this.publicada; }
}

class Modulo implements Contenido {
  private readonly hijos: Contenido[] = [];

  constructor(readonly titulo: string) {}

  agregar(c: Contenido): this { this.hijos.push(c); return this; }

  duracionMinutos(): number {
    return this.hijos.reduce((total, h) => total + h.duracionMinutos(), 0);
  }

  publicado(): boolean {
    return this.hijos.length > 0 && this.hijos.every(h => h.publicado());
  }
}

const curso = new Modulo('Diseño de software')
  .agregar(new Leccion('Bienvenida', 5, true))
  .agregar(new Modulo('Patrones')
    .agregar(new Leccion('Composite', 20, true))
    .agregar(new Leccion('Visitor', 25, false)));

curso.duracionMinutos(); // 50
curso.publicado();       // false`,
};

export const decoratorExample: CodePair = {
  java: `interface RepositorioCursos {
  List<Curso> buscar(Filtro filtro);
}

class ConCache implements RepositorioCursos {
  private final RepositorioCursos interno;
  private final Map<Filtro, List<Curso>> cache = new ConcurrentHashMap<>();

  ConCache(RepositorioCursos interno) { this.interno = interno; }

  public List<Curso> buscar(Filtro filtro) {
    return cache.computeIfAbsent(filtro, interno::buscar);
  }
}

class ConMetricas implements RepositorioCursos {
  private final RepositorioCursos interno;
  private final Metricas metricas;

  ConMetricas(RepositorioCursos interno, Metricas metricas) {
    this.interno = interno;
    this.metricas = metricas;
  }

  public List<Curso> buscar(Filtro filtro) {
    long inicio = System.nanoTime();
    try {
      return interno.buscar(filtro);
    } finally {
      metricas.registrar("catalogo.buscar", System.nanoTime() - inicio);
    }
  }
}

RepositorioCursos repo =
    new ConMetricas(new ConCache(new RepositorioSql(datasource)), metricas);`,
  typescript: `interface RepositorioCursos {
  buscar(filtro: Filtro): Promise<Curso[]>;
}

class ConCache implements RepositorioCursos {
  private readonly cache = new Map<string, Curso[]>();

  constructor(private readonly interno: RepositorioCursos) {}

  async buscar(filtro: Filtro): Promise<Curso[]> {
    const clave = filtro.clave();
    const guardado = this.cache.get(clave);
    if (guardado) return guardado;
    const resultado = await this.interno.buscar(filtro);
    this.cache.set(clave, resultado);
    return resultado;
  }
}

class ConMetricas implements RepositorioCursos {
  constructor(
    private readonly interno: RepositorioCursos,
    private readonly metricas: Metricas,
  ) {}

  async buscar(filtro: Filtro): Promise<Curso[]> {
    const inicio = performance.now();
    try {
      return await this.interno.buscar(filtro);
    } finally {
      this.metricas.registrar('catalogo.buscar', performance.now() - inicio);
    }
  }
}

const repo: RepositorioCursos =
  new ConMetricas(new ConCache(new RepositorioSql(pool)), metricas);`,
};

export const facadeExample: CodePair = {
  java: `class Inscripcion {
  private final Cupos cupos;
  private final Cobros cobros;
  private final Matriculas matriculas;
  private final Avisos avisos;

  Inscripcion(Cupos cupos, Cobros cobros, Matriculas matriculas, Avisos avisos) {
    this.cupos = cupos;
    this.cobros = cobros;
    this.matriculas = matriculas;
    this.avisos = avisos;
  }

  Matricula inscribir(Estudiante e, Curso c) {
    Reserva reserva = cupos.reservar(c);
    try {
      cobros.cobrar(e, c.precio(), reserva.id());
    } catch (PagoRechazado ex) {
      cupos.liberar(reserva);
      throw ex;
    }
    Matricula m = matriculas.crear(e, c, reserva);
    avisos.bienvenida(e, c);
    return m;
  }
}`,
  typescript: `class Inscripcion {
  constructor(
    private readonly cupos: Cupos,
    private readonly cobros: Cobros,
    private readonly matriculas: Matriculas,
    private readonly avisos: Avisos,
  ) {}

  async inscribir(e: Estudiante, c: Curso): Promise<Matricula> {
    const reserva = await this.cupos.reservar(c);
    try {
      await this.cobros.cobrar(e, c.precio, reserva.id);
    } catch (error) {
      await this.cupos.liberar(reserva);
      throw error;
    }
    const m = await this.matriculas.crear(e, c, reserva);
    await this.avisos.bienvenida(e, c);
    return m;
  }
}`,
};

export const flyweightExample: CodePair = {
  java: `record Estilo(String fuente, String color, boolean negrita) {}

final class FabricaEstilos {
  private final Map<Estilo, Estilo> cache = new ConcurrentHashMap<>();

  Estilo obtener(String fuente, String color, boolean negrita) {
    Estilo pedido = new Estilo(fuente, color, negrita);
    return cache.computeIfAbsent(pedido, e -> e);
  }

  int distintos() { return cache.size(); }
}

record Fragmento(String texto, int linea, int columna, Estilo estilo) {}

// 50 000 fragmentos, pero solo unos pocos objetos Estilo en memoria.
Estilo clave = estilos.obtener("Plex Mono", "#264f8c", true);
fragmentos.add(new Fragmento("class", 1, 0, clave));`,
  typescript: `class Estilo {
  constructor(
    readonly fuente: string,
    readonly color: string,
    readonly negrita: boolean,
  ) {
    Object.freeze(this);
  }
}

class FabricaEstilos {
  private readonly cache = new Map<string, Estilo>();

  obtener(fuente: string, color: string, negrita: boolean): Estilo {
    const clave = fuente + '|' + color + '|' + negrita;
    let estilo = this.cache.get(clave);
    if (!estilo) {
      estilo = new Estilo(fuente, color, negrita);
      this.cache.set(clave, estilo);
    }
    return estilo;
  }
}

interface Fragmento {
  texto: string;
  linea: number;
  columna: number;
  estilo: Estilo; // referencia compartida
}`,
};

export const proxyExample: CodePair = {
  java: `interface Video {
  Duration duracion();
  URL urlFirmada(Estudiante e);
}

class VideoProxy implements Video {
  private final String id;
  private final Duration duracion;
  private final ServicioVideos servicio;
  private final Inscripciones inscripciones;
  private VideoRemoto real;                 // se crea al primer uso

  VideoProxy(String id, Duration duracion, ServicioVideos servicio,
             Inscripciones inscripciones) {
    this.id = id;
    this.duracion = duracion;
    this.servicio = servicio;
    this.inscripciones = inscripciones;
  }

  public Duration duracion() { return duracion; }   // sin llamada remota

  public URL urlFirmada(Estudiante e) {
    if (!inscripciones.tieneAcceso(e, id)) {
      throw new AccesoDenegado("No estás inscrito en este curso");
    }
    if (real == null) real = servicio.cargar(id);
    return real.urlFirmada(e);
  }
}`,
  typescript: `interface Video {
  duracion(): number;
  urlFirmada(e: Estudiante): Promise<string>;
}

class VideoProxy implements Video {
  private real?: VideoRemoto;               // se crea al primer uso

  constructor(
    private readonly id: string,
    private readonly segundos: number,
    private readonly servicio: ServicioVideos,
    private readonly inscripciones: Inscripciones,
  ) {}

  duracion(): number { return this.segundos; } // sin llamada remota

  async urlFirmada(e: Estudiante): Promise<string> {
    if (!(await this.inscripciones.tieneAcceso(e, this.id))) {
      throw new AccesoDenegado('No estás inscrito en este curso');
    }
    this.real ??= await this.servicio.cargar(this.id);
    return this.real.urlFirmada(e);
  }
}`,
};

export const strategyExample: CodePair = {
  java: `interface Orden {
  List<Curso> ordenar(List<Curso> cursos);
}

class PorFecha implements Orden {
  public List<Curso> ordenar(List<Curso> cursos) {
    return cursos.stream()
        .sorted(Comparator.comparing(Curso::inicio))
        .toList();
  }
}

class PorPopularidad implements Orden {
  public List<Curso> ordenar(List<Curso> cursos) {
    return cursos.stream()
        .sorted(Comparator.comparingInt(Curso::inscritos).reversed())
        .toList();
  }
}

class Catalogo {
  private final RepositorioCursos repositorio;

  Catalogo(RepositorioCursos repositorio) { this.repositorio = repositorio; }

  List<Curso> listar(Filtro filtro, Orden orden) {
    return orden.ordenar(repositorio.buscar(filtro));
  }
}

Map<String, Orden> ordenes = Map.of(
    "fecha", new PorFecha(),
    "popularidad", new PorPopularidad());
catalogo.listar(filtro, ordenes.get(parametroOrden));`,
  typescript: `type Orden = (cursos: Curso[]) => Curso[];

const porFecha: Orden = cursos =>
  [...cursos].sort((a, b) => a.inicio.getTime() - b.inicio.getTime());

const porPopularidad: Orden = cursos =>
  [...cursos].sort((a, b) => b.inscritos - a.inscritos);

class Catalogo {
  constructor(private readonly repositorio: RepositorioCursos) {}

  async listar(filtro: Filtro, orden: Orden): Promise<Curso[]> {
    return orden(await this.repositorio.buscar(filtro));
  }
}

const ordenes: Record<string, Orden> = {
  fecha: porFecha,
  popularidad: porPopularidad,
};
await catalogo.listar(filtro, ordenes[parametroOrden] ?? porFecha);`,
};

export const templateMethodExample: CodePair = {
  java: `abstract class Importador {
  private final Estudiantes estudiantes;

  protected Importador(Estudiantes estudiantes) { this.estudiantes = estudiantes; }

  // Método plantilla: final para que nadie altere la secuencia.
  public final Informe importar(Origen origen) {
    Informe informe = new Informe();
    for (Fila fila : leerFilas(origen)) {
      try {
        Estudiante e = convertir(fila);
        if (estudiantes.existe(e.correo())) {
          informe.duplicado(fila);
          continue;
        }
        estudiantes.guardar(e);
        despuesDeGuardar(e);
        informe.importado(e);
      } catch (DatoInvalido ex) {
        informe.error(fila, ex.getMessage());
      }
    }
    return informe;
  }

  protected abstract List<Fila> leerFilas(Origen origen);
  protected abstract Estudiante convertir(Fila fila);
  protected void despuesDeGuardar(Estudiante e) {}   // gancho opcional
}

class ImportadorCsv extends Importador {
  ImportadorCsv(Estudiantes estudiantes) { super(estudiantes); }

  protected List<Fila> leerFilas(Origen o) { return Csv.leer(o.archivo(), ';'); }

  protected Estudiante convertir(Fila f) {
    return new Estudiante(f.get("nombre"), Correo.de(f.get("email")));
  }
}`,
  typescript: `abstract class Importador {
  constructor(private readonly estudiantes: Estudiantes) {}

  // Método plantilla: las subclases no lo redefinen.
  async importar(origen: Origen): Promise<Informe> {
    const informe = new Informe();
    for (const fila of await this.leerFilas(origen)) {
      try {
        const e = this.convertir(fila);
        if (await this.estudiantes.existe(e.correo)) {
          informe.duplicado(fila);
          continue;
        }
        await this.estudiantes.guardar(e);
        await this.despuesDeGuardar(e);
        informe.importado(e);
      } catch (error) {
        if (!(error instanceof DatoInvalido)) throw error;
        informe.error(fila, error.message);
      }
    }
    return informe;
  }

  protected abstract leerFilas(origen: Origen): Promise<Fila[]>;
  protected abstract convertir(fila: Fila): Estudiante;
  protected async despuesDeGuardar(_e: Estudiante): Promise<void> {} // gancho
}

class ImportadorCsv extends Importador {
  protected async leerFilas(o: Origen) { return Csv.leer(o.archivo, ';'); }

  protected convertir(f: Fila): Estudiante {
    return new Estudiante(f.get('nombre'), Correo.de(f.get('email')));
  }
}`,
};

export const observerExample: CodePair = {
  java: `record LeccionCompletada(Estudiante estudiante, Leccion leccion, Instant cuando) {}

interface ObservadorProgreso {
  void leccionCompletada(LeccionCompletada evento);
}

class Progreso {
  private final List<ObservadorProgreso> observadores = new CopyOnWriteArrayList<>();

  void suscribir(ObservadorProgreso o) { observadores.add(o); }

  void completar(Estudiante e, Leccion l) {
    registrarCompletada(e, l);
    LeccionCompletada evento = new LeccionCompletada(e, l, Instant.now());
    for (ObservadorProgreso o : observadores) {
      o.leccionCompletada(evento);
    }
  }
}

class Insignias implements ObservadorProgreso {
  public void leccionCompletada(LeccionCompletada ev) {
    if (ev.leccion().esUltimaDelModulo()) otorgar(ev.estudiante(), "modulo-completo");
  }
}

progreso.suscribir(new Insignias());
progreso.suscribir(new Analitica());`,
  typescript: `interface LeccionCompletada {
  estudiante: Estudiante;
  leccion: Leccion;
  cuando: Date;
}

type Observador = (evento: LeccionCompletada) => void;

class Progreso {
  private readonly observadores = new Set<Observador>();

  suscribir(o: Observador): () => void {
    this.observadores.add(o);
    return () => this.observadores.delete(o);   // para desuscribirse
  }

  completar(e: Estudiante, l: Leccion): void {
    this.registrarCompletada(e, l);
    const evento = { estudiante: e, leccion: l, cuando: new Date() };
    for (const o of this.observadores) o(evento);
  }
}

const cancelar = progreso.suscribir(ev => {
  if (ev.leccion.esUltimaDelModulo) insignias.otorgar(ev.estudiante, 'modulo-completo');
});`,
};

export const commandExample: CodePair = {
  java: `interface Comando {
  void ejecutar();
  void deshacer();
}

final class RenombrarLeccion implements Comando {
  private final Leccion leccion;
  private final String nuevoTitulo;
  private String anterior;

  RenombrarLeccion(Leccion leccion, String nuevoTitulo) {
    this.leccion = leccion;
    this.nuevoTitulo = nuevoTitulo;
  }

  public void ejecutar() {
    anterior = leccion.titulo();
    leccion.renombrar(nuevoTitulo);
  }

  public void deshacer() { leccion.renombrar(anterior); }
}

final class Editor {
  private final Deque<Comando> historial = new ArrayDeque<>();

  void ejecutar(Comando c) {
    c.ejecutar();
    historial.push(c);
  }

  void deshacer() {
    if (!historial.isEmpty()) historial.pop().deshacer();
  }
}`,
  typescript: `interface Comando {
  ejecutar(): void;
  deshacer(): void;
}

class RenombrarLeccion implements Comando {
  private anterior?: string;

  constructor(
    private readonly leccion: Leccion,
    private readonly nuevoTitulo: string,
  ) {}

  ejecutar(): void {
    this.anterior = this.leccion.titulo;
    this.leccion.renombrar(this.nuevoTitulo);
  }

  deshacer(): void {
    if (this.anterior !== undefined) this.leccion.renombrar(this.anterior);
  }
}

class Editor {
  private readonly historial: Comando[] = [];

  ejecutar(c: Comando): void {
    c.ejecutar();
    this.historial.push(c);
  }

  deshacer(): void {
    this.historial.pop()?.deshacer();
  }
}`,
};

export const stateExample: CodePair = {
  java: `sealed interface EstadoCurso permits Borrador, EnRevision, Publicado, Archivado {
  default EstadoCurso enviarARevision() { throw invalida("enviar a revisión"); }
  default EstadoCurso aprobar() { throw invalida("aprobar"); }
  default boolean admiteInscripciones() { return false; }
  default boolean editable() { return false; }

  private IllegalStateException invalida(String accion) {
    return new IllegalStateException("No se puede " + accion + " en " + getClass().getSimpleName());
  }
}

record Borrador() implements EstadoCurso {
  public EstadoCurso enviarARevision() { return new EnRevision(); }
  public boolean editable() { return true; }
}

record EnRevision() implements EstadoCurso {
  public EstadoCurso aprobar() { return new Publicado(); }
}

record Publicado() implements EstadoCurso {
  public boolean admiteInscripciones() { return true; }
}

record Archivado() implements EstadoCurso {}

class Curso {
  private EstadoCurso estado = new Borrador();

  void enviarARevision() { estado = estado.enviarARevision(); }
  void aprobar() { estado = estado.aprobar(); }

  Matricula inscribir(Estudiante e) {
    if (!estado.admiteInscripciones()) throw new CursoNoDisponible();
    return new Matricula(this, e);
  }
}`,
  typescript: `interface EstadoCurso {
  readonly nombre: string;
  enviarARevision(): EstadoCurso;
  aprobar(): EstadoCurso;
  admiteInscripciones(): boolean;
}

const invalida = (estado: string, accion: string) =>
  new Error('No se puede ' + accion + ' en ' + estado);

const borrador: EstadoCurso = {
  nombre: 'borrador',
  enviarARevision: () => enRevision,
  aprobar: () => { throw invalida('borrador', 'aprobar'); },
  admiteInscripciones: () => false,
};

const enRevision: EstadoCurso = {
  nombre: 'en revisión',
  enviarARevision: () => { throw invalida('en revisión', 'enviar a revisión'); },
  aprobar: () => publicado,
  admiteInscripciones: () => false,
};

const publicado: EstadoCurso = {
  nombre: 'publicado',
  enviarARevision: () => { throw invalida('publicado', 'enviar a revisión'); },
  aprobar: () => { throw invalida('publicado', 'aprobar'); },
  admiteInscripciones: () => true,
};

class Curso {
  private estado: EstadoCurso = borrador;

  enviarARevision() { this.estado = this.estado.enviarARevision(); }
  aprobar() { this.estado = this.estado.aprobar(); }

  inscribir(e: Estudiante): Matricula {
    if (!this.estado.admiteInscripciones()) throw new CursoNoDisponible();
    return new Matricula(this, e);
  }
}`,
};

export const chainExample: CodePair = {
  java: `sealed interface Resultado permits Aprobado, Rechazado {}
record Aprobado() implements Resultado {}
record Rechazado(String motivo) implements Resultado {}

interface Regla {
  Resultado evaluar(SolicitudInscripcion s);
}

class HayCupo implements Regla {
  public Resultado evaluar(SolicitudInscripcion s) {
    return s.curso().cuposLibres() > 0
        ? new Aprobado()
        : new Rechazado("El curso no tiene cupos disponibles");
  }
}

class RequisitosPrevios implements Regla {
  public Resultado evaluar(SolicitudInscripcion s) {
    List<Curso> faltan = s.curso().requisitos().stream()
        .filter(r -> !s.estudiante().aprobo(r)).toList();
    return faltan.isEmpty() ? new Aprobado()
        : new Rechazado("Te falta aprobar: " + faltan.get(0).titulo());
  }
}

class Validador {
  private final List<Regla> reglas;

  Validador(List<Regla> reglas) { this.reglas = List.copyOf(reglas); }

  Resultado validar(SolicitudInscripcion s) {
    for (Regla r : reglas) {
      Resultado res = r.evaluar(s);
      if (res instanceof Rechazado) return res;   // corta la cadena
    }
    return new Aprobado();
  }
}

Validador paraEmpresas = new Validador(
    List.of(new CursoAbierto(), new HayCupo(), new LicenciasDisponibles()));`,
  typescript: `type Resultado = { ok: true } | { ok: false; motivo: string };
type Regla = (s: SolicitudInscripcion) => Resultado | Promise<Resultado>;

const hayCupo: Regla = s =>
  s.curso.cuposLibres > 0
    ? { ok: true }
    : { ok: false, motivo: 'El curso no tiene cupos disponibles' };

const requisitosPrevios: Regla = s => {
  const falta = s.curso.requisitos.find(r => !s.estudiante.aprobo(r));
  return falta
    ? { ok: false, motivo: 'Te falta aprobar: ' + falta.titulo }
    : { ok: true };
};

async function validar(reglas: Regla[], s: SolicitudInscripcion): Promise<Resultado> {
  for (const regla of reglas) {
    const res = await regla(s);
    if (!res.ok) return res;            // corta la cadena
  }
  return { ok: true };
}

const reglasEmpresa = [cursoAbierto, hayCupo, licenciasDisponibles];
await validar(reglasEmpresa, solicitud);`,
};

export const iteratorExample: CodePair = {
  java: `final class Curso implements Iterable<Leccion> {
  private final List<Contenido> contenidos;

  Curso(List<Contenido> contenidos) { this.contenidos = contenidos; }

  public Iterator<Leccion> iterator() {
    List<Leccion> enOrden = new ArrayList<>();
    aplanar(contenidos, enOrden);
    return Collections.unmodifiableList(enOrden).iterator();
  }

  private static void aplanar(List<Contenido> nivel, List<Leccion> salida) {
    for (Contenido c : nivel) {
      if (c instanceof Leccion l) salida.add(l);
      else if (c instanceof Modulo m) aplanar(m.hijos(), salida);
    }
  }
}

for (Leccion leccion : curso) {
  informe.agregar(leccion.titulo(), progreso.de(ana, leccion));
}`,
  typescript: `class Curso implements Iterable<Leccion> {
  constructor(private readonly contenidos: Contenido[]) {}

  *[Symbol.iterator](): Iterator<Leccion> {
    yield* recorrer(this.contenidos);
  }
}

function* recorrer(nivel: Contenido[]): Generator<Leccion> {
  for (const c of nivel) {
    if (c instanceof Leccion) yield c;
    else if (c instanceof Modulo) yield* recorrer(c.hijos);
  }
}

// Un iterador asíncrono oculta la paginación de la API.
async function* estudiantesDe(cursoId: string): AsyncGenerator<Estudiante> {
  let pagina = 0;
  while (true) {
    const lote = await api.estudiantes(cursoId, { pagina, tamano: 100 });
    yield* lote;
    if (lote.length < 100) return;
    pagina++;
  }
}

for (const leccion of curso) informe.agregar(leccion.titulo);
for await (const e of estudiantesDe('ds-101')) enviarResumen(e);`,
};

export const mediatorExample: CodePair = {
  java: `interface Mediador {
  void cambio(Campo origen);
}

abstract class Campo {
  protected final Mediador mediador;
  protected Campo(Mediador mediador) { this.mediador = mediador; }
  protected void avisar() { mediador.cambio(this); }
}

class FormularioCurso implements Mediador {
  final Casilla gratuito = new Casilla(this);
  final CampoNumero precio = new CampoNumero(this);
  final Casilla certificado = new Casilla(this);
  final Selector plantilla = new Selector(this);

  public void cambio(Campo origen) {
    if (origen == gratuito) {
      precio.habilitado(!gratuito.marcada());
      if (gratuito.marcada()) precio.valor(0);
    } else if (origen == certificado) {
      plantilla.visible(certificado.marcada());
    }
  }
}`,
  typescript: `type Campo = 'gratuito' | 'precio' | 'certificado' | 'plantilla';

class FormularioCurso {
  private estado = {
    gratuito: false,
    precio: 0,
    certificado: false,
    precioHabilitado: true,
    plantillaVisible: false,
  };

  // Cada control solo avisa; el mediador decide los efectos.
  cambio(campo: Campo, valor: boolean | number): void {
    this.estado = { ...this.estado, [campo]: valor };

    if (campo === 'gratuito') {
      this.estado.precioHabilitado = !valor;
      if (valor) this.estado.precio = 0;
    }
    if (campo === 'certificado') {
      this.estado.plantillaVisible = Boolean(valor);
    }
    this.render(this.estado);
  }

  private render(e: typeof this.estado): void { /* actualizar la vista */ }
}`,
};

export const mementoExample: CodePair = {
  java: `final class Evaluacion {
  private List<Pregunta> preguntas = new ArrayList<>();
  private int puntajeMaximo = 100;

  // La instantánea es inmutable y su contenido solo lo lee Evaluacion.
  record Instantanea(List<Pregunta> preguntas, int puntajeMaximo, Instant creada) {}

  Instantanea guardar() {
    return new Instantanea(List.copyOf(preguntas), puntajeMaximo, Instant.now());
  }

  void restaurar(Instantanea i) {
    this.preguntas = new ArrayList<>(i.preguntas());
    this.puntajeMaximo = i.puntajeMaximo();
  }
}

final class Historial {
  private final Deque<Evaluacion.Instantanea> pila = new ArrayDeque<>();
  private final Evaluacion evaluacion;

  Historial(Evaluacion evaluacion) { this.evaluacion = evaluacion; }

  void marcar() { pila.push(evaluacion.guardar()); }

  void volver() {
    if (!pila.isEmpty()) evaluacion.restaurar(pila.pop());
  }
}`,
  typescript: `// Un símbolo privado del módulo hace la instantánea opaca hacia afuera.
const contenido = Symbol('contenido');

interface Instantanea {
  readonly creada: Date;
  readonly [contenido]: { preguntas: Pregunta[]; puntajeMaximo: number };
}

class Evaluacion {
  private preguntas: Pregunta[] = [];
  private puntajeMaximo = 100;

  guardar(): Instantanea {
    return Object.freeze({
      creada: new Date(),
      [contenido]: {
        preguntas: structuredClone(this.preguntas),
        puntajeMaximo: this.puntajeMaximo,
      },
    });
  }

  restaurar(i: Instantanea): void {
    this.preguntas = structuredClone(i[contenido].preguntas);
    this.puntajeMaximo = i[contenido].puntajeMaximo;
  }
}

class Historial {
  private readonly pila: Instantanea[] = [];
  constructor(private readonly evaluacion: Evaluacion) {}

  marcar() { this.pila.push(this.evaluacion.guardar()); }
  volver() {
    const i = this.pila.pop();
    if (i) this.evaluacion.restaurar(i);
  }
}`,
};

export const visitorExample: CodePair = {
  java: `interface VisitanteBloque<R> {
  R texto(BloqueTexto t);
  R video(BloqueVideo v);
  R codigo(BloqueCodigo c);
}

sealed interface Bloque permits BloqueTexto, BloqueVideo, BloqueCodigo {
  <R> R aceptar(VisitanteBloque<R> v);
}

record BloqueTexto(String contenido) implements Bloque {
  public <R> R aceptar(VisitanteBloque<R> v) { return v.texto(this); }
}
record BloqueVideo(Duration duracion) implements Bloque {
  public <R> R aceptar(VisitanteBloque<R> v) { return v.video(this); }
}
record BloqueCodigo(String fuente) implements Bloque {
  public <R> R aceptar(VisitanteBloque<R> v) { return v.codigo(this); }
}

class TiempoLectura implements VisitanteBloque<Duration> {
  public Duration texto(BloqueTexto t) {
    return Duration.ofSeconds(t.contenido().split("\\\\s+").length * 60L / 200);
  }
  public Duration video(BloqueVideo v) { return v.duracion(); }
  public Duration codigo(BloqueCodigo c) {
    return Duration.ofSeconds(c.fuente().lines().count() * 6);
  }
}

Duration total = leccion.bloques().stream()
    .map(b -> b.aceptar(new TiempoLectura()))
    .reduce(Duration.ZERO, Duration::plus);

// Desde Java 21, un switch con patrones sobre la interfaz sealed
// logra lo mismo sin el método aceptar().`,
  typescript: `type Bloque =
  | { tipo: 'texto'; contenido: string }
  | { tipo: 'video'; segundos: number }
  | { tipo: 'codigo'; fuente: string };

// Un «visitante» es un objeto con una función por tipo.
type Visitante<R> = {
  [T in Bloque['tipo']]: (b: Extract<Bloque, { tipo: T }>) => R;
};

function visitar<R>(b: Bloque, v: Visitante<R>): R {
  return (v[b.tipo] as (x: Bloque) => R)(b);
}

const tiempoLectura: Visitante<number> = {
  texto: b => (b.contenido.split(/\\s+/).length / 200) * 60,
  video: b => b.segundos,
  codigo: b => b.fuente.split('\\n').length * 6,
};

const segundos = leccion.bloques
  .map(b => visitar(b, tiempoLectura))
  .reduce((a, s) => a + s, 0);
// Si se agrega un tipo de bloque, TypeScript marca los visitantes incompletos.`,
};

export const interpreterExample: CodePair = {
  java: `interface Regla {
  boolean evaluar(Contexto ctx);
}

record NotaMinima(String evaluacion, double minimo) implements Regla {
  public boolean evaluar(Contexto ctx) {
    return ctx.nota(evaluacion).map(n -> n >= minimo).orElse(false);
  }
}

record AsistenciaMinima(double porcentaje) implements Regla {
  public boolean evaluar(Contexto ctx) { return ctx.asistencia() >= porcentaje; }
}

record Y(Regla izq, Regla der) implements Regla {
  public boolean evaluar(Contexto ctx) { return izq.evaluar(ctx) && der.evaluar(ctx); }
}

record O(Regla izq, Regla der) implements Regla {
  public boolean evaluar(Contexto ctx) { return izq.evaluar(ctx) || der.evaluar(ctx); }
}

// nota("examen-final") >= 4 Y (asistencia >= 75% O tiene_insignia("proyecto"))
Regla certificado = new Y(
    new NotaMinima("examen-final", 4.0),
    new O(new AsistenciaMinima(0.75), new TieneInsignia("proyecto")));

boolean puedeCertificar = certificado.evaluar(Contexto.de(ana, curso));`,
  typescript: `type Regla =
  | { tipo: 'nota'; evaluacion: string; minimo: number }
  | { tipo: 'asistencia'; porcentaje: number }
  | { tipo: 'insignia'; nombre: string }
  | { tipo: 'y'; reglas: Regla[] }
  | { tipo: 'o'; reglas: Regla[] };

function evaluar(r: Regla, ctx: Contexto): boolean {
  switch (r.tipo) {
    case 'nota': return (ctx.nota(r.evaluacion) ?? -Infinity) >= r.minimo;
    case 'asistencia': return ctx.asistencia >= r.porcentaje;
    case 'insignia': return ctx.insignias.has(r.nombre);
    case 'y': return r.reglas.every(x => evaluar(x, ctx));
    case 'o': return r.reglas.some(x => evaluar(x, ctx));
  }
}

// La regla puede guardarse como JSON y validarse antes de usarla.
const certificado: Regla = {
  tipo: 'y',
  reglas: [
    { tipo: 'nota', evaluacion: 'examen-final', minimo: 4 },
    { tipo: 'o', reglas: [
      { tipo: 'asistencia', porcentaje: 0.75 },
      { tipo: 'insignia', nombre: 'proyecto' },
    ] },
  ],
};`,
};

