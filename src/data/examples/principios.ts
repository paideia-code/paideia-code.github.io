// Ejemplos de Diseño y arquitectura sobre la plataforma de cursos.
// Java 17 o posterior y TypeScript 5.
import type {CodePair} from './design';

export const separacionResponsabilidadesExample: CodePair = {
  java: `// HTTP: solo traduce la petición y la respuesta.
@PostMapping("/cursos/{cursoId}/inscripciones")
ResponseEntity<InscripcionDto> inscribir(@PathVariable long cursoId, @AuthenticationPrincipal Usuario u) {
  Inscripcion i = inscribirEstudiante.ejecutar(new InscribirComando(u.id(), cursoId));
  return ResponseEntity.status(201).body(InscripcionDto.de(i));
}

// Caso de uso: coordina, sin saber de HTTP, SQL ni HTML.
@Service
class InscribirEstudiante {
  Inscripcion ejecutar(InscribirComando c) {
    Curso curso = cursos.buscar(c.cursoId()).orElseThrow();
    Inscripcion i = curso.inscribir(c.estudianteId());      // regla de cupos en el dominio
    cursos.guardar(curso);
    if (i.confirmada()) pagos.cobrar(i.cobro());
    notificaciones.inscripcionRecibida(i);
    return i;
  }
}

// Dominio: la regla, sin dependencias técnicas.
class Curso {
  Inscripcion inscribir(EstudianteId e) {
    return inscritos.size() < cupo ? confirmar(e) : ponerEnEspera(e);
  }
}`,
  typescript: `// HTTP
router.post('/cursos/:cursoId/inscripciones', async (req, res) => {
  const i = await inscribirEstudiante({ estudianteId: req.usuario.id, cursoId: Number(req.params.cursoId) });
  res.status(201).json(aDto(i));
});

// Caso de uso
export async function inscribirEstudiante(c: InscribirComando) {
  const curso = await cursos.buscar(c.cursoId);
  const i = curso.inscribir(c.estudianteId);                 // regla en el dominio
  await cursos.guardar(curso);
  if (i.confirmada) await pagos.cobrar(i.cobro);
  await notificaciones.inscripcionRecibida(i);
  return i;
}

// Dominio
export class Curso {
  inscribir(e: EstudianteId): Inscripcion {
    return this.inscritos.length < this.cupo ? this.confirmar(e) : this.ponerEnEspera(e);
  }
}`,
};

export const srpExample: CodePair = {
  java: `// Académico: ¿completó el curso?
class ReglaElegibilidad {
  boolean esElegible(Progreso p) {
    return p.leccionesCompletadas() == p.leccionesTotales() && p.notaFinal().compareTo(NOTA_MINIMA) >= 0;
  }
}

// Coordinación: ¿corresponde mención?
class ReglaMencion {
  Optional<Mencion> mencion(Progreso p) {
    return p.notaFinal().compareTo(new BigDecimal("6.5")) >= 0 ? Optional.of(Mencion.HONROSA) : Optional.empty();
  }
}

// Marketing: ¿cómo se ve?
class RenderCertificadoPdf {
  byte[] render(DatosCertificado d) { /* tipografías, colores, logos */ }
}

// El caso de uso coordina, sin decidir reglas ni formato.
class EmitirCertificado {
  Optional<byte[]> ejecutar(Progreso p) {
    if (!elegibilidad.esElegible(p)) return Optional.empty();
    return Optional.of(render.render(new DatosCertificado(p.estudiante(), p.curso(), mencion.mencion(p))));
  }
}`,
  typescript: `// Académico
export const esElegible = (p: Progreso) =>
  p.leccionesCompletadas === p.leccionesTotales && p.notaFinal >= NOTA_MINIMA;

// Coordinación
export const mencion = (p: Progreso): Mencion | null => (p.notaFinal >= 6.5 ? 'HONROSA' : null);

// Marketing
export function renderCertificadoPdf(d: DatosCertificado): Uint8Array {
  /* tipografías, colores, logos */
}

// Caso de uso
export function emitirCertificado(p: Progreso): Uint8Array | null {
  if (!esElegible(p)) return null;
  return renderCertificadoPdf({ estudiante: p.estudiante, curso: p.curso, mencion: mencion(p) });
}`,
};

export const ocpExample: CodePair = {
  java: `public interface Descuento {
  boolean aplica(Estudiante e, Curso c);
  Dinero aplicar(Dinero precio);
}

@Component class DescuentoEstudiante implements Descuento { /* 20 % si es estudiante regular */ }
@Component class DescuentoConvenio implements Descuento { /* según la universidad en convenio */ }
@Component class DescuentoBeca implements Descuento { /* 100 % con beca vigente */ }

// Cerrada a la modificación: no cambia al agregar descuentos.
@Service
class CalculadoraPrecio {
  private final List<Descuento> descuentos;                 // Spring inyecta todas las implementaciones
  CalculadoraPrecio(List<Descuento> descuentos) { this.descuentos = descuentos; }

  Dinero precio(Curso c, Estudiante e) {
    return descuentos.stream()
        .filter(d -> d.aplica(e, c))
        .map(d -> d.aplicar(c.precioBase()))
        .min(Comparator.naturalOrder())                     // el mejor descuento
        .orElse(c.precioBase());
  }
}

// Abierta a la extensión: el descuento por hermanos es solo esto.
@Component class DescuentoHermanos implements Descuento { /* … */ }`,
  typescript: `export interface Descuento {
  aplica(e: Estudiante, c: Curso): boolean;
  aplicar(precio: Dinero): Dinero;
}

export class CalculadoraPrecio {
  constructor(private readonly descuentos: readonly Descuento[]) {}

  precio(c: Curso, e: Estudiante): Dinero {
    const candidatos = this.descuentos.filter(d => d.aplica(e, c)).map(d => d.aplicar(c.precioBase));
    return candidatos.length ? Dinero.minimo(candidatos) : c.precioBase;
  }
}

// La lista de variantes vive en un solo lugar (composición de la aplicación).
export const calculadora = new CalculadoraPrecio([
  new DescuentoEstudiante(),
  new DescuentoConvenio(convenios),
  new DescuentoBeca(becas),
  new DescuentoHermanos(familias),                            // nuevo: una línea aquí y una clase
]);`,
};

export const lspExample: CodePair = {
  java: `// Antes: el histórico no puede cumplir el contrato completo.
// class AlmacenHistorico implements AlmacenArchivos {
//   public void borrar(String clave) { throw new UnsupportedOperationException(); }   // viola LSP
// }

// Después: contratos que cada implementación puede cumplir.
public interface AlmacenLectura {
  Optional<byte[]> leer(String clave);
}
public interface AlmacenArchivos extends AlmacenLectura {
  void guardar(String clave, byte[] contenido);
  void borrar(String clave);
}

class AlmacenS3 implements AlmacenArchivos { /* … */ }
class AlmacenHistorico implements AlmacenLectura { /* solo lectura, honesto */ }

// El proceso de limpieza pide lo que necesita: solo recibe almacenes que pueden borrar.
class LimpiezaBorradores {
  LimpiezaBorradores(List<AlmacenArchivos> almacenes) { … }
}`,
  typescript: `export interface AlmacenLectura {
  leer(clave: string): Promise<Uint8Array | null>;
}
export interface AlmacenArchivos extends AlmacenLectura {
  guardar(clave: string, contenido: Uint8Array): Promise<void>;
  borrar(clave: string): Promise<void>;
}

export class AlmacenS3 implements AlmacenArchivos { /* … */ }
export class AlmacenHistorico implements AlmacenLectura { /* solo lectura */ }

// El tipo del parámetro ya impide pasar el histórico a la limpieza.
export async function limpiarBorradores(almacenes: AlmacenArchivos[], claves: string[]) {
  for (const a of almacenes) for (const c of claves) await a.borrar(c);
}`,
};

export const ispExample: CodePair = {
  java: `public interface BuscarCursos {
  List<CursoResumen> buscar(FiltroCursos filtro);
}
public interface PublicarCursos {
  void publicar(CursoId id);
  void archivar(CursoId id);
}
public interface ExportarCursos {
  byte[] exportarCsv(Periodo periodo);
}

@Service
class ServicioCursos implements BuscarCursos, PublicarCursos, ExportarCursos { /* … */ }

// El catálogo solo conoce la búsqueda.
@RestController
class CatalogoController {
  private final BuscarCursos cursos;
  CatalogoController(BuscarCursos cursos) { this.cursos = cursos; }
}

// Su prueba solo necesita una lambda.
var controller = new CatalogoController(filtro -> List.of(cursoDePrueba()));`,
  typescript: `// El cliente declara lo que necesita; la implementación no tiene que conocer esta interfaz.
export interface BuscarCursos {
  buscar(filtro: FiltroCursos): Promise<CursoResumen[]>;
}

export function crearCatalogo(cursos: BuscarCursos) {
  return async (req: Request, res: Response) => res.json(await cursos.buscar(aFiltro(req.query)));
}

// En producción se le pasa el servicio completo (cumple la forma).
app.get('/catalogo', crearCatalogo(servicioCursos));

// En la prueba, un objeto con un solo método.
const catalogo = crearCatalogo({ buscar: async () => [cursoDePrueba()] });`,
};

export const dipExample: CodePair = {
  java: `// dominio — sin imports de infraestructura
package plataforma.inscripciones.dominio;

public interface Notificador {
  void inscripcionRecibida(Inscripcion i);
}

public class InscribirEstudiante {
  private final Inscripciones inscripciones;
  private final Notificador notificador;

  public InscribirEstudiante(Inscripciones inscripciones, Notificador notificador) {
    this.inscripciones = inscripciones;
    this.notificador = notificador;
  }
  public Inscripcion ejecutar(InscribirComando c) { /* regla + guardar + notificar */ }
}

// infraestructura — depende del dominio
package plataforma.inscripciones.infra;

class NotificadorSendGrid implements Notificador {
  public void inscripcionRecibida(Inscripcion i) {
    sendGrid.api(new Request(/* plantilla "inscripcion", datos de i */));
  }
}

// Prueba: sin base ni proveedor
var enviados = new ArrayList<Inscripcion>();
var caso = new InscribirEstudiante(new InscripcionesEnMemoria(), enviados::add);`,
  typescript: `// dominio/notificador.ts
export interface Notificador {
  inscripcionRecibida(i: Inscripcion): Promise<void>;
}

// dominio/inscribir-estudiante.ts
export class InscribirEstudiante {
  constructor(private readonly inscripciones: Inscripciones, private readonly notificador: Notificador) {}
  async ejecutar(c: InscribirComando) { /* regla + guardar + notificar */ }
}

// infra/notificador-sendgrid.ts — importa del dominio
import type { Notificador } from '../dominio/notificador';
export class NotificadorSendGrid implements Notificador {
  async inscripcionRecibida(i: Inscripcion) {
    await sgMail.send({ templateId: PLANTILLA_INSCRIPCION, to: i.correo, dynamicTemplateData: { curso: i.curso } });
  }
}

// main.ts — punto de composición
const caso = new InscribirEstudiante(new InscripcionesPostgres(pool), new NotificadorSendGrid());`,
};

export const cohesionExample: CodePair = {
  java: `// Todo lo que sabe de la lista de espera, junto y con los mismos datos.
public class ListaEspera {
  private final CursoId curso;
  private final List<EstudianteId> enEspera = new ArrayList<>();

  public int agregar(EstudianteId e) {
    if (enEspera.contains(e)) throw new YaEnEspera(e);
    enEspera.add(e);
    return enEspera.size();                          // posición
  }

  public int posicion(EstudianteId e) { return enEspera.indexOf(e) + 1; }

  public Optional<EstudianteId> promoverSiguiente() {
    return enEspera.isEmpty() ? Optional.empty() : Optional.of(enEspera.remove(0));
  }

  public void retirar(EstudianteId e) { enEspera.remove(e); }
}

// El job y la notificación siguen existiendo, pero llaman a ListaEspera en vez de reimplementarla.`,
  typescript: `export class ListaEspera {
  private readonly enEspera: EstudianteId[] = [];
  constructor(readonly curso: CursoId) {}

  agregar(e: EstudianteId): number {
    if (this.enEspera.includes(e)) throw new YaEnEspera(e);
    this.enEspera.push(e);
    return this.enEspera.length;                     // posición
  }

  posicion(e: EstudianteId) { return this.enEspera.indexOf(e) + 1; }

  promoverSiguiente(): EstudianteId | undefined { return this.enEspera.shift(); }

  retirar(e: EstudianteId) {
    const i = this.enEspera.indexOf(e);
    if (i >= 0) this.enEspera.splice(i, 1);
  }
}`,
};

export const acoplamientoExample: CodePair = {
  java: `// Antes: reportes conoce los detalles internos de inscripciones.
// jdbc.query("SELECT count(*) FROM inscripciones WHERE curso_id = ? AND estado IN ('PAGADA','CONFIRMADA')", …)

// Después: inscripciones publica lo que otros pueden saber.
package plataforma.inscripciones.api;
public interface ConsultaInscripciones {
  long activasPorCurso(CursoId curso);
}

// La regla de «activa» vive dentro de inscripciones; si cambian los estados, solo cambia aquí.
package plataforma.inscripciones.interno;
class ConsultaInscripcionesSql implements ConsultaInscripciones {
  public long activasPorCurso(CursoId curso) {
    return jdbc.queryForObject(
        "SELECT count(*) FROM inscripciones WHERE curso_id = ? AND estado IN ('PAGADA','CONFIRMADA','EN_CURSO')",
        Long.class, curso.valor());
  }
}

// Reportes depende solo de la interfaz.
class ReporteMatricula {
  ReporteMatricula(ConsultaInscripciones inscripciones) { … }
}`,
  typescript: `// inscripciones/api.ts — lo único que otros módulos pueden importar
export interface ConsultaInscripciones {
  activasPorCurso(curso: CursoId): Promise<number>;
}

// inscripciones/interno/consulta-sql.ts
export const consultaInscripciones: ConsultaInscripciones = {
  async activasPorCurso(curso) {
    const { rows } = await db.query(
      \`SELECT count(*)::int AS n FROM inscripciones
       WHERE curso_id = $1 AND estado IN ('PAGADA','CONFIRMADA','EN_CURSO')\`, [curso]);
    return rows[0].n;
  },
};

// reportes/matricula.ts
import type { ConsultaInscripciones } from '../inscripciones/api';
export const reporteMatricula = (inscripciones: ConsultaInscripciones) => ({ /* … */ });

// eslint: no-restricted-imports impide importar 'inscripciones/interno/*' desde fuera.`,
};

export const encapsulamientoExample: CodePair = {
  java: `public class Curso {
  private int cupo;
  private final List<EstudianteId> inscritos = new ArrayList<>();

  public Curso(int cupo) {
    if (cupo <= 0) throw new IllegalArgumentException("El cupo debe ser positivo");
    this.cupo = cupo;
  }

  public void inscribir(EstudianteId e) {
    if (inscritos.contains(e)) throw new YaInscrito(e);
    if (inscritos.size() >= cupo) throw new SinCupo();
    inscritos.add(e);
  }

  public void cambiarCupo(int nuevo) {
    if (nuevo < inscritos.size()) throw new CupoMenorQueInscritos(nuevo, inscritos.size());
    this.cupo = nuevo;
  }

  public int cuposDisponibles() { return cupo - inscritos.size(); }

  public List<EstudianteId> inscritos() { return List.copyOf(inscritos); }   // copia inmutable
}`,
  typescript: `export class Curso {
  #cupo: number;
  readonly #inscritos = new Set<EstudianteId>();

  constructor(cupo: number) {
    if (cupo <= 0) throw new Error('El cupo debe ser positivo');
    this.#cupo = cupo;
  }

  inscribir(e: EstudianteId) {
    if (this.#inscritos.has(e)) throw new YaInscrito(e);
    if (this.#inscritos.size >= this.#cupo) throw new SinCupo();
    this.#inscritos.add(e);
  }

  cambiarCupo(nuevo: number) {
    if (nuevo < this.#inscritos.size) throw new CupoMenorQueInscritos(nuevo, this.#inscritos.size);
    this.#cupo = nuevo;
  }

  get cuposDisponibles() { return this.#cupo - this.#inscritos.size; }

  get inscritos(): readonly EstudianteId[] { return [...this.#inscritos]; }
}`,
};

export const composicionExample: CodePair = {
  java: `public interface Canal {
  void enviar(Mensaje m);
}

class CanalCorreo implements Canal { public void enviar(Mensaje m) { /* SMTP */ } }
class CanalSms implements Canal { public void enviar(Mensaje m) { /* proveedor SMS */ } }

// Decoradores: añaden comportamiento envolviendo otro Canal.
class ConReintentos implements Canal {
  private final Canal interno; private final int intentos;
  ConReintentos(Canal interno, int intentos) { this.interno = interno; this.intentos = intentos; }
  public void enviar(Mensaje m) {
    for (int i = 1; ; i++) {
      try { interno.enviar(m); return; }
      catch (FalloTransitorio e) { if (i >= intentos) throw e; }
    }
  }
}

class Auditada implements Canal {
  private final Canal interno; private final Auditoria auditoria;
  Auditada(Canal interno, Auditoria auditoria) { this.interno = interno; this.auditoria = auditoria; }
  public void enviar(Mensaje m) { interno.enviar(m); auditoria.registrar(m); }
}

// Cualquier combinación, sin clases nuevas:
Canal notas = new Auditada(new ConReintentos(new CanalCorreo(), 3), auditoria);
Canal recordatorios = new CanalSms();`,
  typescript: `export type Canal = (m: Mensaje) => Promise<void>;

export const canalCorreo: Canal = async m => { /* SMTP */ };
export const canalSms: Canal = async m => { /* proveedor SMS */ };

// Funciones que envuelven un canal y devuelven otro.
export const conReintentos = (interno: Canal, intentos = 3): Canal => async m => {
  for (let i = 1; ; i++) {
    try { return await interno(m); }
    catch (e) { if (i >= intentos || !(e instanceof FalloTransitorio)) throw e; }
  }
};

export const auditada = (interno: Canal, auditoria: Auditoria): Canal => async m => {
  await interno(m);
  await auditoria.registrar(m);
};

// Combinaciones
export const notas = auditada(conReintentos(canalCorreo, 3), auditoria);
export const recordatorios = canalSms;`,
};

export const cqsExample: CodePair = {
  java: `public class ListaEspera {
  private final Deque<EstudianteId> enEspera = new ArrayDeque<>();

  // Consultas: sin efectos
  public Optional<EstudianteId> siguiente() { return Optional.ofNullable(enEspera.peekFirst()); }
  public int tamano() { return enEspera.size(); }
  public boolean estaVacia() { return enEspera.isEmpty(); }

  // Comandos: cambian el estado
  public void agregar(EstudianteId e) { enEspera.addLast(e); }

  public void promoverSiguiente(Curso curso) {
    EstudianteId e = enEspera.pollFirst();
    if (e != null) curso.inscribir(e);
  }
}

// El log de depuración ya no altera nada:
log.debug("Siguiente en espera: {}", lista.siguiente());`,
  typescript: `export class ListaEspera {
  readonly #enEspera: EstudianteId[] = [];

  // Consultas
  get siguiente(): EstudianteId | undefined { return this.#enEspera[0]; }
  get tamano() { return this.#enEspera.length; }

  // Comandos
  agregar(e: EstudianteId): void { this.#enEspera.push(e); }

  promoverSiguiente(curso: Curso): void {
    const e = this.#enEspera.shift();
    if (e) curso.inscribir(e);
  }
}

log.debug({ siguiente: lista.siguiente }, 'estado de la lista');   // seguro`,
};

export const idempotenciaPrincipioExample: CodePair = {
  java: `// Antes: repetir suma de nuevo.
// jdbc.update("UPDATE estudiantes SET puntos = puntos + 10 WHERE id = ?", e);

// Después: registrar el hecho, que no se puede duplicar…
jdbc.update("""
    INSERT INTO lecciones_completadas (estudiante_id, leccion_id, completada_en)
    VALUES (?, ?, ?) ON CONFLICT (estudiante_id, leccion_id) DO NOTHING
    """, e, l, ahora);

// …y derivar los puntos de los hechos.
int puntos = jdbc.queryForObject(
    "SELECT 10 * count(*) FROM lecciones_completadas WHERE estudiante_id = ?", Integer.class, e);`,
  typescript: `// Antes: no idempotente
// await db.query('UPDATE estudiantes SET puntos = puntos + 10 WHERE id = $1', [e]);

// Después: hecho único + cálculo derivado
await db.query(
  \`INSERT INTO lecciones_completadas (estudiante_id, leccion_id, completada_en)
   VALUES ($1, $2, now()) ON CONFLICT (estudiante_id, leccion_id) DO NOTHING\`, [e, l]);

const { rows: [{ puntos }] } = await db.query(
  'SELECT 10 * count(*)::int AS puntos FROM lecciones_completadas WHERE estudiante_id = $1', [e]);`,
};

export const statelessExample: CodePair = {
  java: `// Sesiones en Redis: cualquier instancia las ve.
// build.gradle: implementation 'org.springframework.session:spring-session-data-redis'
// application.yml: spring.session.store-type: redis

// Archivos: subida directa al almacenamiento con URL prefirmada; la API nunca los guarda en disco.
@PostMapping("/entregas/{id}/url-subida")
UrlSubida urlSubida(@PathVariable long id, @AuthenticationPrincipal Usuario u) {
  String clave = "entregas/%d/%s".formatted(id, UUID.randomUUID());
  PresignedPutObjectRequest r = presigner.presignPutObject(b -> b
      .signatureDuration(Duration.ofMinutes(10))
      .putObjectRequest(p -> p.bucket(BUCKET).key(clave)));
  return new UrlSubida(r.url().toString(), clave);
}`,
  typescript: `// Sesiones en Redis
app.use(session({ store: new RedisStore({ client: redis }), secret: config.SESSION_SECRET, resave: false, saveUninitialized: false }));

// Subida directa al almacenamiento
app.post('/entregas/:id/url-subida', async (req, res) => {
  const clave = \`entregas/\${req.params.id}/\${crypto.randomUUID()}\`;
  const url = await getSignedUrl(s3, new PutObjectCommand({ Bucket: BUCKET, Key: clave }), { expiresIn: 600 });
  res.json({ url, clave });
});

// Prueba sencilla: matar una instancia al azar durante una prueba de carga no debe producir errores visibles.`,
};

