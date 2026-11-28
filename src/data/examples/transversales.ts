// Ejemplos de Diseño y arquitectura sobre la plataforma de cursos.
// Java 17 o posterior y TypeScript 5.
import type {CodePair} from './design';

export const consistentHashingExample: CodePair = {
  java: `final class AnilloConsistente {
  private final TreeMap<Long, String> anillo = new TreeMap<>();
  private final int virtuales;

  AnilloConsistente(int virtuales) { this.virtuales = virtuales; }

  void agregar(String nodo) {
    for (int i = 0; i < virtuales; i++) anillo.put(hash(nodo + "#" + i), nodo);
  }

  void quitar(String nodo) {
    for (int i = 0; i < virtuales; i++) anillo.remove(hash(nodo + "#" + i));
  }

  String nodoPara(String clave) {
    if (anillo.isEmpty()) throw new IllegalStateException("Sin nodos");
    Map.Entry<Long, String> e = anillo.ceilingEntry(hash(clave));
    return (e != null ? e : anillo.firstEntry()).getValue();   // da la vuelta
  }

  private static long hash(String s) {
    byte[] d = MessageDigest.getInstance("MD5").digest(s.getBytes(UTF_8));
    return ByteBuffer.wrap(d).getLong() & 0xffffffffL;
  }
}

var anillo = new AnilloConsistente(100);
List.of("cache-1", "cache-2", "cache-3", "cache-4").forEach(anillo::agregar);
String nodo = anillo.nodoPara("estudiante:ana");
anillo.agregar("cache-5");   // solo ~20 % de las claves cambia de nodo`,
  typescript: `import { createHash } from 'node:crypto';

const hash = (s: string) => createHash('md5').update(s).digest().readUInt32BE(0);

class AnilloConsistente {
  private puntos: { h: number; nodo: string }[] = [];

  constructor(private readonly virtuales = 100) {}

  agregar(nodo: string) {
    for (let i = 0; i < this.virtuales; i++) this.puntos.push({ h: hash(\`\${nodo}#\${i}\`), nodo });
    this.puntos.sort((a, b) => a.h - b.h);
  }

  quitar(nodo: string) {
    this.puntos = this.puntos.filter(p => p.nodo !== nodo);
  }

  nodoPara(clave: string): string {
    const h = hash(clave);
    let lo = 0, hi = this.puntos.length;           // búsqueda binaria
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.puntos[mid].h < h) lo = mid + 1; else hi = mid;
    }
    return this.puntos[lo % this.puntos.length].nodo;  // da la vuelta
  }
}

const anillo = new AnilloConsistente();
['cache-1', 'cache-2', 'cache-3', 'cache-4'].forEach(n => anillo.agregar(n));
anillo.nodoPara('estudiante:ana');`,
};

export const rateLimitExample: CodePair = {
  java: `final class CuboDeFichas {
  private final double capacidad;
  private final double recargaPorSegundo;
  private double fichas;
  private long ultimaRecargaNanos;

  CuboDeFichas(double capacidad, double recargaPorSegundo) {
    this.capacidad = capacidad;
    this.recargaPorSegundo = recargaPorSegundo;
    this.fichas = capacidad;
    this.ultimaRecargaNanos = System.nanoTime();
  }

  synchronized boolean intentar() {
    long ahora = System.nanoTime();
    fichas = Math.min(capacidad, fichas + (ahora - ultimaRecargaNanos) / 1e9 * recargaPorSegundo);
    ultimaRecargaNanos = ahora;
    if (fichas < 1) return false;
    fichas -= 1;
    return true;
  }
}

@Component
class LimiteDeTasaFiltro extends OncePerRequestFilter {
  private final Map<String, CuboDeFichas> cubos = new ConcurrentHashMap<>();

  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res,
                                  FilterChain chain) throws IOException, ServletException {
    String cliente = Optional.ofNullable(req.getHeader("X-Api-Key")).orElse(req.getRemoteAddr());
    CuboDeFichas cubo = cubos.computeIfAbsent(cliente, k -> new CuboDeFichas(20, 5));
    if (!cubo.intentar()) {
      res.setStatus(429);
      res.setHeader("Retry-After", "1");
      return;
    }
    chain.doFilter(req, res);
  }
}
// Con varias réplicas, el estado del cubo va en Redis (p. ej. con Bucket4j).`,
  typescript: `class CuboDeFichas {
  private fichas: number;
  private ultima = performance.now();

  constructor(private readonly capacidad: number, private readonly recargaPorSegundo: number) {
    this.fichas = capacidad;
  }

  intentar(): boolean {
    const ahora = performance.now();
    this.fichas = Math.min(this.capacidad,
      this.fichas + ((ahora - this.ultima) / 1000) * this.recargaPorSegundo);
    this.ultima = ahora;
    if (this.fichas < 1) return false;
    this.fichas -= 1;
    return true;
  }
}

const cubos = new Map<string, CuboDeFichas>();

// Middleware de Express
export function limiteDeTasa(req: Request, res: Response, next: NextFunction) {
  const cliente = req.header('x-api-key') ?? req.ip;
  let cubo = cubos.get(cliente);
  if (!cubo) cubos.set(cliente, (cubo = new CuboDeFichas(20, 5)));

  if (!cubo.intentar()) {
    res.set('Retry-After', '1').status(429).json({ error: 'Demasiadas peticiones' });
    return;
  }
  next();
}
// Con varias réplicas, el estado va en Redis o se usa el límite del API Gateway.`,
};

export const sloExample: CodePair = {
  java: `record VentanaSlo(long validas, long buenas, double objetivo) {
  double sli() { return validas == 0 ? 1.0 : (double) buenas / validas; }

  double presupuestoTotal() { return (1 - objetivo) * validas; }   // errores permitidos

  double presupuestoRestante() {
    long malas = validas - buenas;
    return 1 - malas / presupuestoTotal();       // 1 = intacto, 0 = agotado
  }
}

// Tasa de consumo: cuánto más rápido que lo «sostenible» se gasta el presupuesto.
static double tasaDeConsumo(long validasUltimaHora, long malasUltimaHora, double objetivo) {
  double tasaError = (double) malasUltimaHora / validasUltimaHora;
  return tasaError / (1 - objetivo);
}

var mes = new VentanaSlo(1_200_000, 1_195_200, 0.995);
// sli = 0,996 · presupuesto total = 6000 errores · restante = 20 %

double consumo = tasaDeConsumo(5_000, 360, 0.995);  // 14,4
if (consumo > 14.4) alertar("Se agota el presupuesto mensual en ~2 días");`,
  typescript: `type VentanaSlo = { validas: number; buenas: number; objetivo: number };

const sli = (v: VentanaSlo) => (v.validas === 0 ? 1 : v.buenas / v.validas);

function presupuestoRestante(v: VentanaSlo): number {
  const permitidos = (1 - v.objetivo) * v.validas;
  return 1 - (v.validas - v.buenas) / permitidos;   // 1 = intacto, 0 = agotado
}

const tasaDeConsumo = (validas: number, malas: number, objetivo: number) =>
  malas / validas / (1 - objetivo);

// Regla de alerta en Prometheus (SLO del 99,5 %, ventanas de 1 h y 5 min):
// - alert: InscripcionConsumeSloRapido
//   expr: |
//     (sum(rate(inscripciones_total{resultado="error"}[1h]))
//       / sum(rate(inscripciones_total[1h]))) > (14.4 * 0.005)
//     and
//     (sum(rate(inscripciones_total{resultado="error"}[5m]))
//       / sum(rate(inscripciones_total[5m]))) > (14.4 * 0.005)`,
};

export const txEnrollExample: CodePair = {
  java: `@Service
class Inscripciones {
  private final JdbcTemplate jdbc;

  Inscripciones(JdbcTemplate jdbc) { this.jdbc = jdbc; }

  @Transactional          // una conexión, un BEGIN, un COMMIT o ROLLBACK
  public void inscribir(long estudianteId, long cursoId) {
    int filas = jdbc.update(
        "UPDATE cursos SET cupos = cupos - 1 WHERE id = ? AND cupos > 0", cursoId);
    if (filas == 0) throw new SinCupos(cursoId);

    // Restricción UNIQUE (estudiante_id, curso_id): si ya estaba inscrito,
    // lanza DuplicateKeyException y se revierte también el cupo.
    jdbc.update("INSERT INTO inscripciones (estudiante_id, curso_id) VALUES (?, ?)",
        estudianteId, cursoId);

    jdbc.update("INSERT INTO avisos_pendientes (tipo, estudiante_id, curso_id) VALUES ('BIENVENIDA', ?, ?)",
        estudianteId, cursoId);
    // El correo NO se envía aquí: otro proceso lee avisos_pendientes tras el commit.
  }
}`,
  typescript: `import { Pool } from 'pg';
const pool = new Pool();

export async function inscribir(estudianteId: number, cursoId: number) {
  const cx = await pool.connect();            // la misma conexión para todo
  try {
    await cx.query('BEGIN');
    const r = await cx.query(
      'UPDATE cursos SET cupos = cupos - 1 WHERE id = $1 AND cupos > 0', [cursoId]);
    if (r.rowCount === 0) throw new SinCupos(cursoId);

    await cx.query(
      'INSERT INTO inscripciones (estudiante_id, curso_id) VALUES ($1, $2)',
      [estudianteId, cursoId]);               // UNIQUE: falla si ya estaba inscrito

    await cx.query(
      "INSERT INTO avisos_pendientes (tipo, estudiante_id, curso_id) VALUES ('BIENVENIDA', $1, $2)",
      [estudianteId, cursoId]);

    await cx.query('COMMIT');
  } catch (e) {
    await cx.query('ROLLBACK');               // el cupo vuelve
    throw e;
  } finally {
    cx.release();
  }
}`,
};

export const concurrencyExample: CodePair = {
  java: `// 1) Actualización condicional: la regla vive en la escritura.
int filas = jdbc.update(
    "UPDATE cursos SET cupos = cupos - 1 WHERE id = ? AND cupos > 0", cursoId);
if (filas == 0) throw new SinCupos(cursoId);

// 2) Optimista con JPA: @Version compara la versión al guardar.
@Entity
class Curso {
  @Id Long id;
  int cupos;
  @Version long version;    // UPDATE ... WHERE id = ? AND version = ?

  void reservarCupo() {
    if (cupos == 0) throw new SinCupos(id);
    cupos--;
  }
}

@Retryable(retryFor = OptimisticLockingFailureException.class, maxAttempts = 3)
@Transactional
public void inscribir(long estudianteId, long cursoId) {
  Curso curso = cursos.findById(cursoId).orElseThrow();   // relee en cada intento
  curso.reservarCupo();
  inscripciones.save(new Inscripcion(estudianteId, cursoId));
}

// 3) Pesimista: bloquear la fila hasta el commit.
@Lock(LockModeType.PESSIMISTIC_WRITE)
@Query("select c from Curso c where c.id = :id")
Optional<Curso> buscarParaActualizar(Long id);`,
  typescript: `// 1) Actualización condicional
const r = await tx.query(
  'UPDATE cursos SET cupos = cupos - 1 WHERE id = $1 AND cupos > 0', [cursoId]);
if (r.rowCount === 0) throw new SinCupos(cursoId);

// 2) Optimista con versión y reintento que vuelve a leer
async function reservarConVersion(cursoId: number, intentos = 3): Promise<void> {
  for (let i = 0; i < intentos; i++) {
    const { rows: [c] } = await db.query(
      'SELECT cupos, version FROM cursos WHERE id = $1', [cursoId]);
    if (c.cupos === 0) throw new SinCupos(cursoId);

    const r = await db.query(
      'UPDATE cursos SET cupos = $1, version = version + 1 WHERE id = $2 AND version = $3',
      [c.cupos - 1, cursoId, c.version]);
    if (r.rowCount === 1) return;          // nadie lo cambió entre medio
  }
  throw new ConflictoPersistente(cursoId);
}

// 3) Pesimista: SELECT ... FOR UPDATE dentro de la transacción
await tx.query('SELECT cupos FROM cursos WHERE id = $1 FOR UPDATE', [cursoId]);`,
};

export const constraintsExample: CodePair = {
  java: `// Migración (Flyway): las reglas viven en el esquema.
// CREATE TABLE inscripciones (
//   id            BIGSERIAL PRIMARY KEY,
//   estudiante_id BIGINT NOT NULL REFERENCES estudiantes(id),
//   curso_id      BIGINT NOT NULL REFERENCES cursos(id),
//   creada_en     TIMESTAMPTZ NOT NULL DEFAULT now(),
//   CONSTRAINT inscripcion_unica UNIQUE (estudiante_id, curso_id)
// );
// ALTER TABLE cursos ADD CONSTRAINT cupos_no_negativos CHECK (cupos >= 0);

@Transactional
public Inscripcion inscribir(long estudianteId, long cursoId) {
  try {
    return inscripciones.saveAndFlush(new Inscripcion(estudianteId, cursoId));
  } catch (DataIntegrityViolationException e) {
    if (violo(e, "inscripcion_unica")) throw new YaInscrito(estudianteId, cursoId);
    throw e;
  }
}

private static boolean violo(DataIntegrityViolationException e, String restriccion) {
  return e.getMostSpecificCause().getMessage().contains(restriccion);
}`,
  typescript: `// Migración
// ALTER TABLE inscripciones
//   ADD CONSTRAINT inscripcion_unica UNIQUE (estudiante_id, curso_id);
// ALTER TABLE cursos ADD CONSTRAINT cupos_no_negativos CHECK (cupos >= 0);

const VIOLACION_UNICA = '23505';      // código SQLSTATE de PostgreSQL

export async function inscribir(estudianteId: number, cursoId: number) {
  try {
    await db.query(
      'INSERT INTO inscripciones (estudiante_id, curso_id) VALUES ($1, $2)',
      [estudianteId, cursoId]);
  } catch (e: any) {
    if (e.code === VIOLACION_UNICA && e.constraint === 'inscripcion_unica') {
      throw new YaInscrito(estudianteId, cursoId);    // error de negocio claro
    }
    throw e;
  }
}`,
};

export const cacheAsideExample: CodePair = {
  java: `@Service
class CatalogoCursos {
  private final RedisTemplate<String, CursoDto> redis;
  private final CursoRepository repo;
  private static final Duration TTL = Duration.ofMinutes(10);

  CursoDto detalle(long id) {
    String clave = "curso:" + id;
    try {
      CursoDto enCache = redis.opsForValue().get(clave);
      if (enCache != null) return enCache;               // hit
    } catch (RedisConnectionFailureException e) {
      log.warn("Caché no disponible, se lee de la base", e);   // degradar, no fallar
    }
    CursoDto curso = repo.detalle(id).orElseThrow();      // miss
    try { redis.opsForValue().set(clave, curso, TTL); } catch (RuntimeException ignorada) {}
    return curso;
  }

  @Transactional
  void editar(long id, CambiosCurso cambios) {
    repo.aplicar(id, cambios);
    // Borrar después del commit, para no invalidar un cambio que se revierta.
    TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
      public void afterCommit() { redis.delete("curso:" + id); }
    });
  }
}
// Spring también ofrece @Cacheable y @CacheEvict para lo mismo.`,
  typescript: `import { createClient } from 'redis';
const redis = createClient();
const TTL_SEGUNDOS = 600;

export async function detalleCurso(id: number): Promise<CursoDto> {
  const clave = \`curso:\${id}\`;
  try {
    const enCache = await redis.get(clave);
    if (enCache) return JSON.parse(enCache);              // hit
  } catch (e) {
    log.warn({ e }, 'caché no disponible');               // degradar, no fallar
  }

  const curso = await repo.detalle(id);                   // miss
  redis.set(clave, JSON.stringify(curso), { EX: TTL_SEGUNDOS }).catch(() => {});
  return curso;
}

export async function editarCurso(id: number, cambios: CambiosCurso) {
  await db.transaction(tx => repo.aplicar(tx, id, cambios));   // primero el commit
  await redis.del(\`curso:\${id}\`);                               // luego invalidar
}`,
};

export const sagaExample: CodePair = {
  java: `enum EstadoSaga { INICIADA, CUPO_RESERVADO, COBRADA, COMPLETADA, COMPENSANDO, CANCELADA }

@Service
class SagaInscripcion {
  private final SagaRepo sagas;
  private final CuposCliente cupos;
  private final PagosCliente pagos;
  private final InscripcionesCliente inscripciones;

  void ejecutar(UUID sagaId, long estudianteId, long cursoId, long monto) {
    Saga s = sagas.crearOCargar(sagaId, estudianteId, cursoId);   // idempotente
    try {
      if (s.estado() == INICIADA) {
        cupos.reservar(sagaId, cursoId);                 // T1
        s = sagas.avanzar(s, CUPO_RESERVADO);
      }
      if (s.estado() == CUPO_RESERVADO) {
        pagos.cobrar(sagaId, estudianteId, monto);       // T2 (clave = sagaId)
        s = sagas.avanzar(s, COBRADA);
      }
      if (s.estado() == COBRADA) {
        inscripciones.confirmar(sagaId, estudianteId, cursoId);  // T3
        sagas.avanzar(s, COMPLETADA);
      }
    } catch (PagoRechazado | CupoNoDisponible e) {
      compensar(sagas.avanzar(s, COMPENSANDO));
    }
  }

  private void compensar(Saga s) {
    if (s.paso(COBRADA)) pagos.reembolsar(s.id());        // C2
    if (s.paso(CUPO_RESERVADO)) cupos.liberar(s.id());   // C1
    sagas.avanzar(s, CANCELADA);
  }
}`,
  typescript: `type Estado = 'INICIADA' | 'CUPO_RESERVADO' | 'COBRADA' | 'COMPLETADA' | 'COMPENSANDO' | 'CANCELADA';

export async function sagaInscripcion(sagaId: string, estudianteId: string, cursoId: string, monto: number) {
  let s = await sagas.crearOCargar(sagaId, { estudianteId, cursoId });   // retoma si se cayó
  try {
    if (s.estado === 'INICIADA') {
      await cupos.reservar(sagaId, cursoId);                     // T1
      s = await sagas.avanzar(s, 'CUPO_RESERVADO');
    }
    if (s.estado === 'CUPO_RESERVADO') {
      await pagos.cobrar(sagaId, estudianteId, monto);           // T2, idempotente por sagaId
      s = await sagas.avanzar(s, 'COBRADA');
    }
    if (s.estado === 'COBRADA') {
      await inscripciones.confirmar(sagaId, estudianteId, cursoId);   // T3
      await sagas.avanzar(s, 'COMPLETADA');
    }
  } catch (e) {
    if (!(e instanceof ErrorDeNegocio)) throw e;      // los técnicos se reintentan
    s = await sagas.avanzar(s, 'COMPENSANDO');
    if (s.historial.includes('COBRADA')) await pagos.reembolsar(sagaId);         // C2
    if (s.historial.includes('CUPO_RESERVADO')) await cupos.liberar(sagaId);     // C1
    await sagas.avanzar(s, 'CANCELADA');
  }
}`,
};

export const cqrsExample: CodePair = {
  java: `// Lado de escritura: comandos que pasan por el modelo de dominio.
record PublicarCurso(long cursoId, long profesorId) {}

@Service
class ComandosCurso {
  @Transactional
  void manejar(PublicarCurso cmd) {
    Curso curso = cursos.porId(cmd.cursoId());
    curso.publicar(cmd.profesorId());        // reglas e invariantes
    cursos.guardar(curso);
    eventos.publicar(new CursoPublicado(curso.id(), curso.titulo(), curso.tema()));
  }
}

// Lado de lectura: consultas directas, sin modelo de dominio.
record FilaCatalogo(long id, String titulo, String tema, String nivel, int precio, double valoracion) {}

@Repository
class ConsultasCatalogo {
  List<FilaCatalogo> buscar(String tema, String nivel) {
    return jdbc.query("""
        SELECT id, titulo, tema, nivel, precio, valoracion
        FROM catalogo_lectura                  -- tabla pensada para esta pantalla
        WHERE tema = ? AND nivel = ? ORDER BY valoracion DESC LIMIT 50
        """, filaCatalogo, tema, nivel);
  }
}

// Proyector: mantiene el modelo de lectura a partir de eventos.
@EventListener
void al(CursoPublicado e) {
  jdbc.update("INSERT INTO catalogo_lectura (id, titulo, tema) VALUES (?, ?, ?)",
      e.cursoId(), e.titulo(), e.tema());
}`,
  typescript: `// Escritura
export async function publicarCurso(cmd: { cursoId: string; profesorId: string }) {
  await db.transaction(async tx => {
    const curso = await cursos.porId(tx, cmd.cursoId);
    curso.publicar(cmd.profesorId);            // reglas
    await cursos.guardar(tx, curso);
    await outbox.agregar(tx, { tipo: 'CursoPublicado', cursoId: curso.id, titulo: curso.titulo });
  });
}

// Lectura: forma pensada para la pantalla del catálogo
export async function buscarEnCatalogo(tema: string, nivel: string) {
  const { rows } = await db.query(
    \`SELECT id, titulo, nivel, precio, valoracion
       FROM catalogo_lectura
      WHERE tema = $1 AND nivel = $2
      ORDER BY valoracion DESC LIMIT 50\`, [tema, nivel]);
  return rows;
}

// Proyector
bus.on('CursoPublicado', async e => {
  await db.query(
    'INSERT INTO catalogo_lectura (id, titulo) VALUES ($1, $2) ON CONFLICT (id) DO UPDATE SET titulo = $2',
    [e.cursoId, e.titulo]);                    // idempotente
});`,
};

export const eventSourcingExample: CodePair = {
  java: `sealed interface EventoProgreso permits Inscrito, LeccionCompletada, LeccionReiniciada {}
record Inscrito(String estudianteId, String cursoId, int totalLecciones) implements EventoProgreso {}
record LeccionCompletada(String leccionId) implements EventoProgreso {}
record LeccionReiniciada(String leccionId) implements EventoProgreso {}

record Progreso(int total, Set<String> completadas) {
  static Progreso desde(List<EventoProgreso> eventos) {
    Progreso p = new Progreso(0, Set.of());
    for (EventoProgreso e : eventos) p = p.aplicar(e);
    return p;
  }

  Progreso aplicar(EventoProgreso e) {
    return switch (e) {
      case Inscrito i -> new Progreso(i.totalLecciones(), Set.of());
      case LeccionCompletada c -> new Progreso(total, union(completadas, c.leccionId()));
      case LeccionReiniciada r -> new Progreso(total, sin(completadas, r.leccionId()));
    };
  }

  // Comando: valida y devuelve los eventos nuevos, sin modificar nada.
  List<EventoProgreso> completar(String leccionId) {
    if (completadas.contains(leccionId)) return List.of();   // idempotente
    return List.of(new LeccionCompletada(leccionId));
  }
}

void completarLeccion(String flujo, String leccionId) {
  Flujo f = almacen.leer(flujo);                       // eventos + versión
  List<EventoProgreso> nuevos = Progreso.desde(f.eventos()).completar(leccionId);
  almacen.agregar(flujo, nuevos, f.version());         // falla si la versión cambió
}`,
  typescript: `type EventoProgreso =
  | { tipo: 'Inscrito'; totalLecciones: number }
  | { tipo: 'LeccionCompletada'; leccionId: string }
  | { tipo: 'LeccionReiniciada'; leccionId: string };

type Progreso = { total: number; completadas: ReadonlySet<string> };

const inicial: Progreso = { total: 0, completadas: new Set() };

function aplicar(p: Progreso, e: EventoProgreso): Progreso {
  switch (e.tipo) {
    case 'Inscrito': return { total: e.totalLecciones, completadas: new Set() };
    case 'LeccionCompletada': return { ...p, completadas: new Set([...p.completadas, e.leccionId]) };
    case 'LeccionReiniciada': {
      const c = new Set(p.completadas); c.delete(e.leccionId);
      return { ...p, completadas: c };
    }
  }
}

export async function completarLeccion(flujo: string, leccionId: string) {
  const { eventos, version } = await almacen.leer(flujo);
  const estado = eventos.reduce(aplicar, inicial);
  if (estado.completadas.has(leccionId)) return;                  // idempotente
  await almacen.agregar(flujo, [{ tipo: 'LeccionCompletada', leccionId }], version);
}`,
};

export const materializedViewExample: CodePair = {
  java: `// Opción 1: vista materializada de PostgreSQL con refresco periódico.
// CREATE MATERIALIZED VIEW panel_profesor AS
//   SELECT c.id AS curso_id, c.profesor_id,
//          count(i.*)                AS inscritos,
//          avg(p.porcentaje)         AS progreso_medio,
//          avg(n.nota)               AS nota_media
//   FROM cursos c
//   LEFT JOIN inscripciones i ON i.curso_id = c.id
//   LEFT JOIN progreso p      ON p.inscripcion_id = i.id
//   LEFT JOIN notas n         ON n.inscripcion_id = i.id
//   GROUP BY c.id, c.profesor_id;
// CREATE UNIQUE INDEX ON panel_profesor (curso_id);

@Scheduled(fixedDelay = 300_000)   // cada 5 minutos
void refrescar() {
  // CONCURRENTLY permite seguir leyendo mientras se recalcula.
  jdbc.execute("REFRESH MATERIALIZED VIEW CONCURRENTLY panel_profesor");
}

// Opción 2: tabla actualizada por eventos (solo lo que cambia).
@EventListener
void al(EstudianteInscrito e) {
  jdbc.update("""
      INSERT INTO panel_profesor_live (curso_id, inscritos) VALUES (?, 1)
      ON CONFLICT (curso_id) DO UPDATE SET inscritos = panel_profesor_live.inscritos + 1
      """, e.cursoId());
}`,
  typescript: `// Refresco periódico
setInterval(() =>
  db.query('REFRESH MATERIALIZED VIEW CONCURRENTLY panel_profesor')
    .catch(e => log.error({ e }, 'no se pudo refrescar panel_profesor')),
  5 * 60_000);

// Lectura: rápida, sin joins
export async function panelDe(profesorId: string) {
  const { rows } = await db.query(
    'SELECT curso_id, inscritos, progreso_medio, nota_media FROM panel_profesor WHERE profesor_id = $1',
    [profesorId]);
  return rows;
}

// Por eventos, con deduplicación para que repetir un evento no cuente dos veces
bus.on('EstudianteInscrito', async e => {
  await db.transaction(async tx => {
    const nuevo = await tx.query(
      'INSERT INTO eventos_procesados (id) VALUES ($1) ON CONFLICT DO NOTHING', [e.id]);
    if (nuevo.rowCount === 0) return;           // ya procesado
    await tx.query(
      \`INSERT INTO panel_profesor_live (curso_id, inscritos) VALUES ($1, 1)
       ON CONFLICT (curso_id) DO UPDATE SET inscritos = panel_profesor_live.inscritos + 1\`,
      [e.cursoId]);
  });
});`,
};

export const shardingExample: CodePair = {
  java: `// Directorio: institución → shard. Permite mover instituciones grandes.
@Component
class DirectorioShards {
  private final Map<String, DataSource> shards;          // "shard-1" → DataSource
  private final Map<String, String> asignacion;          // institución → "shard-1"

  DataSource para(String institucionId) {
    String shard = asignacion.getOrDefault(institucionId, porHash(institucionId));
    return shards.get(shard);
  }

  private String porHash(String institucionId) {
    return "shard-" + (Math.floorMod(institucionId.hashCode(), shards.size()) + 1);
  }
}

@Service
class Inscripciones {
  private final DirectorioShards directorio;

  void inscribir(String institucionId, long estudianteId, long cursoId) {
    JdbcTemplate jdbc = new JdbcTemplate(directorio.para(institucionId));
    // Toda la operación ocurre en un shard: la transacción sigue siendo local.
    new TransactionTemplate(new DataSourceTransactionManager(jdbc.getDataSource()))
        .executeWithoutResult(tx -> {
          jdbc.update("UPDATE cursos SET cupos = cupos - 1 WHERE id = ? AND cupos > 0", cursoId);
          jdbc.update("INSERT INTO inscripciones (estudiante_id, curso_id) VALUES (?, ?)",
              estudianteId, cursoId);
        });
  }
}`,
  typescript: `const shards = new Map<string, Pool>([
  ['shard-1', new Pool({ connectionString: process.env.SHARD_1 })],
  ['shard-2', new Pool({ connectionString: process.env.SHARD_2 })],
]);
const asignacion = await cargarDirectorio();     // institución → shard

function shardPara(institucionId: string): Pool {
  const nombre = asignacion.get(institucionId);
  if (!nombre) throw new Error(\`Institución sin shard: \${institucionId}\`);
  return shards.get(nombre)!;
}

export async function inscribir(institucionId: string, estudianteId: number, cursoId: number) {
  const cx = await shardPara(institucionId).connect();
  try {
    await cx.query('BEGIN');
    await cx.query('UPDATE cursos SET cupos = cupos - 1 WHERE id = $1 AND cupos > 0', [cursoId]);
    await cx.query('INSERT INTO inscripciones (estudiante_id, curso_id) VALUES ($1, $2)',
      [estudianteId, cursoId]);
    await cx.query('COMMIT');
  } catch (e) { await cx.query('ROLLBACK'); throw e; } finally { cx.release(); }
}

// Consulta global: preguntar a todos los shards y combinar.
export async function totalInscritos() {
  const r = await Promise.all([...shards.values()].map(p =>
    p.query('SELECT count(*)::int AS n FROM inscripciones')));
  return r.reduce((s, x) => s + x.rows[0].n, 0);
}`,
};

export const requestResponseExample: CodePair = {
  java: `record Valoracion(double promedio, int cantidad) {
  static final Valoracion DESCONOCIDA = new Valoracion(0, 0);
}

@Component
class ValoracionesCliente {
  private final RestClient http = RestClient.builder()
      .baseUrl("http://valoraciones.interno")
      .requestFactory(fabricaConTimeouts(Duration.ofMillis(200), Duration.ofMillis(500)))
      .build();

  Valoracion de(long cursoId) {
    try {
      return http.get().uri("/valoraciones?curso={id}", cursoId)
          .retrieve().body(Valoracion.class);
    } catch (ResourceAccessException e) {          // timeout o conexión rechazada
      log.warn("Valoraciones no respondió a tiempo para el curso {}", cursoId);
      return Valoracion.DESCONOCIDA;               // la página se muestra igual
    }
  }
}`,
  typescript: `type Valoracion = { promedio: number; cantidad: number } | null;

export async function valoracionDe(cursoId: number): Promise<Valoracion> {
  try {
    const r = await fetch(\`http://valoraciones.interno/valoraciones?curso=\${cursoId}\`, {
      signal: AbortSignal.timeout(500),          // nunca esperar indefinidamente
    });
    if (!r.ok) throw new Error(\`HTTP \${r.status}\`);
    return (await r.json()) as Valoracion;
  } catch (e) {
    log.warn({ cursoId, e }, 'valoraciones no disponible');
    return null;                                  // la página se muestra sin valoración
  }
}`,
};

export const asyncMessagingExample: CodePair = {
  java: `// Publicador: guarda la nota y deja el evento en la outbox (misma transacción).
@Transactional
public void ponerNotaFinal(long inscripcionId, double nota) {
  inscripciones.registrarNota(inscripcionId, nota);
  if (nota >= 4.0) outbox.agregar(new CursoAprobado(UUID.randomUUID(), inscripcionId, nota));
}

// Consumidor (Spring AMQP): procesa cuando puede.
@RabbitListener(queues = "certificados.curso-aprobado")
public void alAprobar(CursoAprobado e) {
  if (procesados.yaVisto(e.eventoId())) return;     // al menos una vez → deduplicar
  certificados.generar(e.inscripcionId());
  procesados.marcar(e.eventoId());
}`,
  typescript: `// Publicador
export async function ponerNotaFinal(inscripcionId: string, nota: number) {
  await db.transaction(async tx => {
    await inscripciones.registrarNota(tx, inscripcionId, nota);
    if (nota >= 4) {
      await outbox.agregar(tx, { id: crypto.randomUUID(), tipo: 'CursoAprobado', inscripcionId, nota });
    }
  });   // responde al profesor sin esperar certificado, correo ni ERP
}

// Consumidor (amqplib)
canal.consume('certificados.curso-aprobado', async msg => {
  const e = JSON.parse(msg!.content.toString());
  try {
    if (!(await procesados.yaVisto(e.id))) {
      await certificados.generar(e.inscripcionId);
      await procesados.marcar(e.id);
    }
    canal.ack(msg!);                    // confirmar solo al terminar
  } catch (err) {
    canal.nack(msg!, false, false);     // a la DLQ tras agotar reintentos
  }
});`,
};

export const queueLevelingExample: CodePair = {
  java: `// Productor: encola y responde de inmediato.
@PostMapping("/certificados")
ResponseEntity<Void> solicitar(@RequestBody SolicitudCertificado s) {
  rabbit.convertAndSend("certificados", s);
  return ResponseEntity.accepted()                       // 202: aceptado, no terminado
      .location(URI.create("/certificados/" + s.inscripcionId()))
      .build();
}

// Consumidor: procesa de a uno, con un número fijo de consumidores.
@RabbitListener(queues = "certificados", concurrency = "3")   // 3 en paralelo
void generar(SolicitudCertificado s) {
  certificados.generarSiFalta(s.inscripcionId());              // idempotente
}

// application.yml
// spring.rabbitmq.listener.simple.prefetch: 1   # no acaparar mensajes`,
  typescript: `import { SQSClient, SendMessageCommand, ReceiveMessageCommand, DeleteMessageCommand } from '@aws-sdk/client-sqs';
const sqs = new SQSClient({});

// Productor
app.post('/certificados', async (req, res) => {
  await sqs.send(new SendMessageCommand({ QueueUrl: COLA, MessageBody: JSON.stringify(req.body) }));
  res.status(202).location(\`/certificados/\${req.body.inscripcionId}\`).end();
});

// Consumidor: retira hasta 10 mensajes y los procesa a su ritmo.
async function bucleConsumidor() {
  while (true) {
    const { Messages = [] } = await sqs.send(new ReceiveMessageCommand({
      QueueUrl: COLA, MaxNumberOfMessages: 10, WaitTimeSeconds: 20 }));
    for (const m of Messages) {
      await certificados.generarSiFalta(JSON.parse(m.Body!).inscripcionId);
      await sqs.send(new DeleteMessageCommand({ QueueUrl: COLA, ReceiptHandle: m.ReceiptHandle! }));
    }
  }
}`,
};

export const pubSubExample: CodePair = {
  java: `// Declaración (Spring AMQP): un exchange topic y una cola por suscriptor.
@Bean TopicExchange inscripciones() { return new TopicExchange("inscripciones"); }

@Bean Queue colaCorreo()  { return QueueBuilder.durable("correo.inscripciones").deadLetterExchange("dlx").build(); }
@Bean Queue colaPanel()   { return QueueBuilder.durable("panel.inscripciones").build(); }

@Bean Binding b1() { return BindingBuilder.bind(colaCorreo()).to(inscripciones()).with("estudiante.inscrito"); }
@Bean Binding b2() { return BindingBuilder.bind(colaPanel()).to(inscripciones()).with("estudiante.*"); }

// Publicador: no sabe quién escucha.
rabbit.convertAndSend("inscripciones", "estudiante.inscrito",
    new EstudianteInscrito(UUID.randomUUID(), estudianteId, cursoId, Instant.now()));

// Suscriptor de correo
@RabbitListener(queues = "correo.inscripciones")
void enviarBienvenida(EstudianteInscrito e) { correo.bienvenida(e); }`,
  typescript: `import { Kafka } from 'kafkajs';
const kafka = new Kafka({ brokers: ['kafka:9092'] });

// Publicador
const productor = kafka.producer();
await productor.send({
  topic: 'inscripciones',
  messages: [{ key: cursoId, value: JSON.stringify({ tipo: 'EstudianteInscrito', estudianteId, cursoId }) }],
});

// Cada suscriptor usa su propio grupo: recibe todos los eventos.
async function suscribir(grupo: string, manejar: (e: any) => Promise<void>) {
  const c = kafka.consumer({ groupId: grupo });
  await c.subscribe({ topic: 'inscripciones' });
  await c.run({ eachMessage: async ({ message }) => manejar(JSON.parse(message.value!.toString())) });
}

await suscribir('correo', e => correo.bienvenida(e));
await suscribir('panel-profesor', e => panel.sumarInscrito(e.cursoId));
await suscribir('becas', e => becas.revisar(e.estudianteId));   // nuevo, sin tocar al publicador`,
};

export const pipesFiltersExample: CodePair = {
  java: `// En memoria: cada filtro es una función del mismo tipo.
interface Filtro extends UnaryOperator<Video> {}

Filtro validar = v -> { if (!v.formatoSoportado()) throw new FormatoInvalido(v.id()); return v; };
Filtro extraerAudio = v -> v.conAudio(audio.extraer(v.archivo()));
Filtro subtitular = v -> v.conSubtitulos(transcriptor.transcribir(v.audio()));
Filtro miniatura = v -> v.conMiniatura(imagenes.cuadroCentral(v.archivo()));

Video procesado = Stream.of(validar, extraerAudio, subtitular, miniatura)
    .reduce(Function.identity(), Function::andThen, Function::andThen)
    .apply(videoSubido);

// Distribuido: cada etapa consume de una cola y publica en la siguiente.
@RabbitListener(queues = "video.subtitular", concurrency = "2")
void subtitular(VideoConAudio v) {
  rabbit.convertAndSend("video.transcodificar", v.conSubtitulos(transcriptor.transcribir(v.audio())));
}

@RabbitListener(queues = "video.transcodificar", concurrency = "10")   // la etapa lenta escala sola
void transcodificar(VideoSubtitulado v) { /* ... */ }`,
  typescript: `type Filtro<E, S> = (entrada: E) => Promise<S>;

const validar: Filtro<Video, Video> = async v => {
  if (!v.formatoSoportado) throw new FormatoInvalido(v.id);
  return v;
};
const extraerAudio: Filtro<Video, Video> = async v => ({ ...v, audio: await audio.extraer(v.archivo) });
const subtitular: Filtro<Video, Video> = async v => ({ ...v, subtitulos: await transcribir(v.audio!) });
const miniatura: Filtro<Video, Video> = async v => ({ ...v, miniatura: await cuadroCentral(v.archivo) });

const tuberia = (...filtros: Filtro<Video, Video>[]): Filtro<Video, Video> =>
  v => filtros.reduce((p, f) => p.then(f), Promise.resolve(v));

const procesarVideo = tuberia(validar, extraerAudio, subtitular, miniatura);
await procesarVideo(videoSubido);`,
};

export const outboxExample: CodePair = {
  java: `// 1) El cambio y el mensaje, en la misma transacción.
@Transactional
public void ponerNotaFinal(long inscripcionId, double nota) {
  inscripciones.registrarNota(inscripcionId, nota);
  if (nota >= 4.0) {
    jdbc.update("""
        INSERT INTO outbox (id, tipo, clave, contenido, creado_en)
        VALUES (?, 'CursoAprobado', ?, ?::jsonb, now())
        """, UUID.randomUUID(), String.valueOf(inscripcionId),
        json(new CursoAprobado(inscripcionId, nota)));
  }
}

// 2) El relé: publica pendientes en orden y los marca.
@Scheduled(fixedDelay = 1000)
@Transactional
public void publicarPendientes() {
  List<FilaOutbox> filas = jdbc.query("""
      SELECT id, tipo, clave, contenido FROM outbox
      WHERE enviado_en IS NULL ORDER BY creado_en LIMIT 100
      FOR UPDATE SKIP LOCKED          -- varias instancias sin pisarse
      """, filaOutbox);
  for (FilaOutbox f : filas) {
    rabbit.invoke(t -> {               // espera la confirmación del broker
      t.convertAndSend("eventos", f.tipo(), f.contenido(), m -> { m.getMessageProperties().setMessageId(f.id().toString()); return m; });
      return t.waitForConfirms(5000);
    });
    jdbc.update("UPDATE outbox SET enviado_en = now() WHERE id = ?", f.id());
  }
}`,
  typescript: `// 1) Cambio + mensaje en una transacción
export async function ponerNotaFinal(inscripcionId: string, nota: number) {
  await db.transaction(async tx => {
    await inscripciones.registrarNota(tx, inscripcionId, nota);
    if (nota >= 4) {
      await tx.query(
        \`INSERT INTO outbox (id, tipo, clave, contenido) VALUES ($1, 'CursoAprobado', $2, $3)\`,
        [crypto.randomUUID(), inscripcionId, { inscripcionId, nota }]);
    }
  });
}

// 2) Relé por sondeo
export async function publicarPendientes() {
  await db.transaction(async tx => {
    const { rows } = await tx.query(
      \`SELECT id, tipo, clave, contenido FROM outbox
        WHERE enviado_en IS NULL ORDER BY creado_en LIMIT 100
        FOR UPDATE SKIP LOCKED\`);
    for (const f of rows) {
      await canalConConfirmacion.publish('eventos', f.tipo, Buffer.from(JSON.stringify(f.contenido)),
        { messageId: f.id, persistent: true });
      await canalConConfirmacion.waitForConfirms();
      await tx.query('UPDATE outbox SET enviado_en = now() WHERE id = $1', [f.id]);
    }
  });
}
setInterval(() => publicarPendientes().catch(e => log.error({ e })), 1000);`,
};

export const dlqExample: CodePair = {
  java: `// Cola principal con DLQ configurada en el broker.
@Bean Queue certificados() {
  return QueueBuilder.durable("certificados")
      .deadLetterExchange("").deadLetterRoutingKey("certificados.dlq").build();
}
@Bean Queue certificadosDlq() { return QueueBuilder.durable("certificados.dlq").build(); }

// Reintentos con espera creciente para errores transitorios; luego, a la DLQ.
@Bean RetryOperationsInterceptor reintentos() {
  return RetryInterceptorBuilder.stateless()
      .maxAttempts(3).backOffOptions(1000, 2.0, 10000)
      .recoverer(new RejectAndDontRequeueRecoverer())      // → DLQ
      .build();
}

@RabbitListener(queues = "certificados")
void manejar(CursoAprobado e) {
  Inscripcion i = inscripciones.buscar(e.inscripcionId())
      // Error permanente: no tiene sentido reintentar.
      .orElseThrow(() -> new AmqpRejectAndDontRequeueException("Inscripción inexistente " + e.inscripcionId()));
  certificados.emitirSiNoExiste(i);
}`,
  typescript: `// SQS: la política de redrive envía a la DLQ tras 3 recepciones fallidas.
// RedrivePolicy: { "deadLetterTargetArn": "arn:aws:sqs:...:certificados-dlq", "maxReceiveCount": "3" }

export const handler: SQSHandler = async evento => {
  const fallidos: { itemIdentifier: string }[] = [];
  for (const m of evento.Records) {
    try {
      const e = JSON.parse(m.body);
      const insc = await inscripciones.buscar(e.inscripcionId);
      if (!insc) {
        // Permanente: registrar el motivo y no reintentar.
        await dlqManual.enviar(m.body, { motivo: 'inscripcion-inexistente' });
        continue;
      }
      await certificados.emitirSiNoExiste(insc);
    } catch {
      fallidos.push({ itemIdentifier: m.messageId });   // transitorio: SQS reintentará
    }
  }
  return { batchItemFailures: fallidos };
};`,
};

export const correlationIdExample: CodePair = {
  java: `// Filtro HTTP: toma el id entrante o crea uno, y lo pone en el MDC de logs.
@Component
class FiltroCorrelacion extends OncePerRequestFilter {
  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
      throws ServletException, IOException {
    String id = Optional.ofNullable(req.getHeader("X-Correlation-Id"))
        .orElse(UUID.randomUUID().toString());
    MDC.put("correlationId", id);                 // aparece en cada línea de log
    res.setHeader("X-Correlation-Id", id);
    try { chain.doFilter(req, res); } finally { MDC.remove("correlationId"); }
  }
}

// Al publicar un mensaje, se copia el id.
rabbit.convertAndSend("eventos", "estudiante.inscrito", evento, m -> {
  m.getMessageProperties().setCorrelationId(MDC.get("correlationId"));
  return m;
});

// Al consumir, se restaura.
@RabbitListener(queues = "correo.inscripciones")
void manejar(EstudianteInscrito e, @Header(AmqpHeaders.CORRELATION_ID) String id) {
  MDC.put("correlationId", id);
  try { correo.bienvenida(e); } finally { MDC.remove("correlationId"); }
}`,
  typescript: `import { AsyncLocalStorage } from 'node:async_hooks';
const contexto = new AsyncLocalStorage<{ correlationId: string }>();

// Middleware HTTP
app.use((req, res, next) => {
  const correlationId = req.header('x-correlation-id') ?? crypto.randomUUID();
  res.setHeader('x-correlation-id', correlationId);
  contexto.run({ correlationId }, next);
});

// Logger que añade el id automáticamente
export const log = pino({ mixin: () => ({ correlationId: contexto.getStore()?.correlationId }) });

// Publicar
canal.publish('eventos', 'estudiante.inscrito', Buffer.from(JSON.stringify(evento)), {
  correlationId: contexto.getStore()?.correlationId,
});

// Consumir
canal.consume('correo.inscripciones', msg =>
  contexto.run({ correlationId: msg!.properties.correlationId }, () => manejar(msg!)));`,
};

export const tolerantReaderTsExample: CodePair = {
  java: `// Jackson: ignorar campos desconocidos y leer solo lo que se usa.
@JsonIgnoreProperties(ignoreUnknown = true)
record EventoInscripcion(String estudianteId, String cursoId, String modalidad) {}

enum Modalidad { ONLINE, PRESENCIAL, OTRA;
  static Modalidad de(String v) {
    try { return v == null ? OTRA : valueOf(v); }
    catch (IllegalArgumentException e) { return OTRA; }    // valor nuevo → OTRA
  }
}

record DatosCertificado(String estudianteId, String cursoId, Modalidad modalidad) {
  static DatosCertificado desde(EventoInscripcion e) {
    if (e.estudianteId() == null || e.cursoId() == null) {
      throw new MensajeInvalido("Faltan estudianteId o cursoId");   // lo esencial sí se valida
    }
    return new DatosCertificado(e.estudianteId(), e.cursoId(), Modalidad.de(e.modalidad()));
  }
}`,
  typescript: `import { z } from 'zod';

// Solo lo que se usa; zod ignora los campos extra por defecto.
const EventoInscripcion = z.object({
  estudianteId: z.string(),
  cursoId: z.string(),
  modalidad: z.string().optional(),
});

type Modalidad = 'online' | 'presencial' | 'otra';
const aModalidad = (v?: string): Modalidad =>
  v === 'online' || v === 'presencial' ? v : 'otra';      // desconocido → 'otra'

export function datosCertificado(mensaje: unknown) {
  const e = EventoInscripcion.parse(mensaje);              // falla solo si falta lo esencial
  return { estudianteId: e.estudianteId, cursoId: e.cursoId, modalidad: aModalidad(e.modalidad) };
}`,
};

export const messageTranslatorTsExample: CodePair = {
  java: `// Formato de origen (XML del ERP)
@JacksonXmlRootElement(localName = "Matricula")
@JsonIgnoreProperties(ignoreUnknown = true)
record MatriculaErp(@JacksonXmlProperty(localName = "RUT") String rut,
                    @JacksonXmlProperty(localName = "COD_ASIG") String codigoAsignatura,
                    @JacksonXmlProperty(localName = "EST_MAT") String estado,
                    @JacksonXmlProperty(localName = "FEC_MOD") String fecha) {}

// Formato de destino
record CambioMatricula(String estudianteRut, String cursoId, EstadoMatricula estado, LocalDate fecha) {}

final class TraductorMatriculas {
  private static final Map<String, EstadoMatricula> ESTADOS = Map.of(
      "01", EstadoMatricula.ACTIVA, "02", EstadoMatricula.SUSPENDIDA, "03", EstadoMatricula.RETIRADO);
  private static final DateTimeFormatter FECHA_ERP = DateTimeFormatter.ofPattern("dd/MM/yyyy");

  private final MapaCursos cursos;   // código de asignatura → curso de la plataforma

  CambioMatricula traducir(MatriculaErp m) {
    EstadoMatricula estado = Optional.ofNullable(ESTADOS.get(m.estado()))
        .orElseThrow(() -> new CodigoDesconocido("EST_MAT", m.estado()));
    return new CambioMatricula(Rut.normalizar(m.rut()), cursos.desdeErp(m.codigoAsignatura()),
        estado, LocalDate.parse(m.fecha(), FECHA_ERP));
  }
}`,
  typescript: `import { XMLParser } from 'fast-xml-parser';

type MatriculaErp = { RUT: string; COD_ASIG: string; EST_MAT: string; FEC_MOD: string };
type CambioMatricula = {
  estudianteRut: string; cursoId: string;
  estado: 'ACTIVA' | 'SUSPENDIDA' | 'RETIRADO'; fecha: string;
};

const ESTADOS: Record<string, CambioMatricula['estado']> = {
  '01': 'ACTIVA', '02': 'SUSPENDIDA', '03': 'RETIRADO',
};

const aIso = (ddmmaaaa: string) => {
  const [d, m, a] = ddmmaaaa.split('/');
  return \`\${a}-\${m}-\${d}\`;
};

export function traducir(xml: string): CambioMatricula {
  const m: MatriculaErp = new XMLParser().parse(xml).Matricula;
  const estado = ESTADOS[m.EST_MAT];
  if (!estado) throw new CodigoDesconocido('EST_MAT', m.EST_MAT);   // error claro, no un valor inventado
  return {
    estudianteRut: normalizarRut(m.RUT),
    cursoId: cursoDesdeErp(m.COD_ASIG),
    estado,
    fecha: aIso(m.FEC_MOD),
  };
}`,
};

export const cdcExample: CodePair = {
  java: `// Proveedor (Pagos): verifica todos los contratos publicados.
@Provider("pagos")
@PactBroker
@SpringBootTest(webEnvironment = RANDOM_PORT)
class ContratosPagosTest {
  @LocalServerPort int puerto;

  @BeforeEach void destino(PactVerificationContext ctx) {
    ctx.setTarget(new HttpTestTarget("localhost", puerto));
  }

  @TestTemplate @ExtendWith(PactVerificationInvocationContextProvider.class)
  void verificar(PactVerificationContext ctx) { ctx.verifyInteraction(); }

  @State("existe el pago 123 aprobado")
  void pagoAprobado() { pagos.guardar(new Pago("123", 25000, APROBADO)); }
}`,
  typescript: `// Consumidor (Inscripciones) con Pact JS
import { PactV3, MatchersV3 as M } from '@pact-foundation/pact';

const pact = new PactV3({ consumer: 'inscripciones', provider: 'pagos' });

it('consulta el estado de un pago', () => {
  pact
    .given('existe el pago 123 aprobado')
    .uponReceiving('una consulta de pago')
    .withRequest({ method: 'GET', path: '/pagos/123' })
    .willRespondWith({
      status: 200,
      body: { estado: M.regex('APROBADO|RECHAZADO|PENDIENTE', 'APROBADO'), monto: M.integer(25000) },
      // Solo lo que inscripciones usa: el proveedor puede cambiar el resto.
    });

  return pact.executeTest(async servidorFalso => {
    const pago = await new PagosCliente(servidorFalso.url).estado('123');
    expect(pago.aprobado).toBe(true);
  });
});`,
};

export const timeoutExample: CodePair = {
  java: `// Cliente HTTP de JDK con timeouts explícitos.
HttpClient http = HttpClient.newBuilder()
    .connectTimeout(Duration.ofMillis(200))
    .build();

HttpRequest req = HttpRequest.newBuilder(URI.create("http://valoraciones.interno/valoraciones?curso=42"))
    .timeout(Duration.ofMillis(500))                   // respuesta completa
    .build();

try {
  HttpResponse<String> r = http.send(req, BodyHandlers.ofString());
} catch (HttpTimeoutException e) {
  // Resultado desconocido: degradar, reintentar si es idempotente, o propagar.
}

// Pool de conexiones a la base (HikariCP): no esperar indefinidamente por una conexión.
// spring.datasource.hikari.connection-timeout: 1000
// Consulta: statement timeout en PostgreSQL
// spring.jpa.properties.jakarta.persistence.query.timeout: 2000`,
  typescript: `// fetch con timeout total
const r = await fetch('http://valoraciones.interno/valoraciones?curso=42', {
  signal: AbortSignal.timeout(500),
});

// Propagar un deadline por la cadena: cada salto usa lo que queda.
export async function conDeadline<T>(deadline: number, fn: (signal: AbortSignal) => Promise<T>) {
  const restante = deadline - Date.now();
  if (restante <= 0) throw new DeadlineVencido();
  return fn(AbortSignal.timeout(restante));
}

app.get('/cursos/:id', async (req, res) => {
  const deadline = Date.now() + 1000;                  // presupuesto de esta petición
  const curso = await conDeadline(deadline, s => catalogo.curso(req.params.id, { signal: s }));
  const valoracion = await conDeadline(Math.min(deadline, Date.now() + 300), s =>
    valoraciones.de(req.params.id, { signal: s })).catch(() => null);
  res.json({ ...curso, valoracion });
});

// node-postgres: statement_timeout por conexión
const pool = new Pool({ statement_timeout: 2000, connectionTimeoutMillis: 1000 });`,
};

export const retryExample: CodePair = {
  java: `// Resilience4j
RetryConfig config = RetryConfig.custom()
    .maxAttempts(3)
    .intervalFunction(IntervalFunction.ofExponentialRandomBackoff(
        Duration.ofMillis(500), 2.0, 0.5))                 // 0,5 s, 1 s, 2 s con ±50 %
    .retryOnException(e -> e instanceof IOException
        || (e instanceof HttpServerErrorException h && h.getStatusCode().value() == 503))
    .ignoreExceptions(HttpClientErrorException.class)       // 4xx: no reintentar
    .build();

Retry retry = Retry.of("correo", config);

Supplier<Respuesta> enviar = Retry.decorateSupplier(retry,
    () -> proveedorCorreo.enviar(mensaje, claveIdempotencia));   // misma clave en cada intento

// Con Spring: @Retryable(retryFor = IOException.class, maxAttempts = 3,
//                        backoff = @Backoff(delay = 500, multiplier = 2, random = true))`,
  typescript: `const esTransitorio = (e: unknown) =>
  e instanceof TypeError ||                                   // error de red en fetch
  (e instanceof HttpError && [429, 502, 503, 504].includes(e.status)) ||
  (e instanceof DOMException && e.name === 'TimeoutError');

export async function conReintentos<T>(fn: () => Promise<T>, { intentos = 3, base = 500 } = {}): Promise<T> {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (e) {
      if (i >= intentos || !esTransitorio(e)) throw e;
      const tope = base * 2 ** (i - 1);
      const espera = Math.random() * tope;                    // "full jitter"
      await new Promise(r => setTimeout(r, espera));
    }
  }
}

const clave = crypto.randomUUID();                            // una vez, fuera del bucle
await conReintentos(() => proveedorCorreo.enviar(mensaje, { idempotencyKey: clave }));`,
};

export const circuitBreakerExample: CodePair = {
  java: `// Resilience4j
CircuitBreakerConfig config = CircuitBreakerConfig.custom()
    .slidingWindowType(SlidingWindowType.COUNT_BASED)
    .slidingWindowSize(20)                       // últimas 20 llamadas
    .minimumNumberOfCalls(10)
    .failureRateThreshold(50)                    // abrir con ≥ 50 % de fallos
    .slowCallDurationThreshold(Duration.ofSeconds(1))
    .slowCallRateThreshold(80)                   // o con ≥ 80 % de llamadas lentas
    .waitDurationInOpenState(Duration.ofSeconds(30))
    .permittedNumberOfCallsInHalfOpenState(3)
    .build();

CircuitBreaker cb = CircuitBreaker.of("pagos", config);

ResultadoPago cobrar(Cobro c) {
  try {
    return cb.executeSupplier(() -> pagos.cobrar(c));
  } catch (CallNotPermittedException abierto) {
    // Respuesta inmediata: guardar como pendiente y procesar cuando vuelva.
    pendientes.guardar(c);
    return ResultadoPago.pendiente("El pago se procesará en unos minutos");
  }
}`,
  typescript: `// opossum
import CircuitBreaker from 'opossum';

const cb = new CircuitBreaker((c: Cobro) => pagos.cobrar(c), {
  timeout: 2000,                    // una llamada lenta cuenta como fallo
  errorThresholdPercentage: 50,
  volumeThreshold: 10,              // mínimo de llamadas antes de evaluar
  resetTimeout: 30_000,             // tiempo abierto antes de probar
});

cb.fallback(async (c: Cobro) => {
  await pendientes.guardar(c);
  return { estado: 'PENDIENTE', mensaje: 'El pago se procesará en unos minutos' };
});

cb.on('open', () => log.warn('circuito de pagos ABIERTO'));
cb.on('close', () => log.info('circuito de pagos cerrado'));

export const cobrar = (c: Cobro) => cb.fire(c);`,
};

export const idempotencyKeyExample: CodePair = {
  java: `@PostMapping("/pagos")
ResponseEntity<ResultadoPago> pagar(@RequestHeader("Idempotency-Key") String clave,
                                    @RequestBody SolicitudPago s) {
  String huella = sha256(s);                                    // para detectar otro contenido
  Optional<RegistroIdempotencia> previo = registros.buscar(clave);
  if (previo.isPresent()) {
    RegistroIdempotencia r = previo.get();
    if (!r.huella().equals(huella)) return ResponseEntity.unprocessableEntity().build();
    if (r.enCurso()) return ResponseEntity.status(409).build();  // el primero aún no termina
    return ResponseEntity.status(r.estado()).body(r.respuesta()); // mismo resultado
  }
  try {
    registros.crearEnCurso(clave, huella);                      // INSERT con UNIQUE(clave)
  } catch (DuplicateKeyException carrera) {
    return ResponseEntity.status(409).build();
  }
  ResultadoPago resultado = pagos.cobrar(s, clave);              // el proveedor también recibe la clave
  registros.completar(clave, 201, resultado);
  return ResponseEntity.status(201).body(resultado);
}`,
  typescript: `app.post('/pagos', async (req, res) => {
  const clave = req.header('Idempotency-Key');
  if (!clave) return res.status(400).json({ error: 'Falta Idempotency-Key' });
  const huella = sha256(JSON.stringify(req.body));

  const nuevo = await db.query(
    \`INSERT INTO idempotencia (clave, huella, estado) VALUES ($1, $2, 'EN_CURSO')
     ON CONFLICT (clave) DO NOTHING\`, [clave, huella]);

  if (nuevo.rowCount === 0) {
    const { rows: [r] } = await db.query('SELECT * FROM idempotencia WHERE clave = $1', [clave]);
    if (r.huella !== huella) return res.status(422).json({ error: 'Clave reutilizada con otro contenido' });
    if (r.estado === 'EN_CURSO') return res.status(409).json({ error: 'En proceso' });
    return res.status(r.codigo).json(r.respuesta);                 // repetición: mismo resultado
  }

  const resultado = await pagos.cobrar(req.body, { idempotencyKey: clave });
  await db.query(
    \`UPDATE idempotencia SET estado = 'COMPLETO', codigo = 201, respuesta = $2 WHERE clave = $1\`,
    [clave, resultado]);
  res.status(201).json(resultado);
});

// En la app: una clave por intención, reutilizada en cada reintento.
const clave = crypto.randomUUID();
await conReintentos(() => api.post('/pagos', solicitud, { headers: { 'Idempotency-Key': clave } }));`,
};

export const idempotentReceiverExample: CodePair = {
  java: `@RabbitListener(queues = "gamificacion.lecciones")
@Transactional
public void alCompletar(LeccionCompletada e) {
  // Estrategia 1: el efecto ya es idempotente (UNIQUE estudiante + lección).
  int filas = jdbc.update("""
      INSERT INTO lecciones_completadas (estudiante_id, leccion_id, puntos)
      VALUES (?, ?, 10) ON CONFLICT (estudiante_id, leccion_id) DO NOTHING
      """, e.estudianteId(), e.leccionId());
  if (filas == 0) return;                       // ya estaba: nada que hacer
  // Los puntos totales se calculan con SUM(puntos), nunca con un contador que se incrementa.
}

// Estrategia 2: tabla de mensajes procesados, para efectos que no son idempotentes.
@RabbitListener(queues = "facturacion.inscripciones")
@Transactional
public void alInscribir(EstudianteInscrito e) {
  int nuevo = jdbc.update(
      "INSERT INTO mensajes_procesados (id, consumidor) VALUES (?, 'facturacion') ON CONFLICT DO NOTHING",
      e.eventoId());
  if (nuevo == 0) return;                       // duplicado
  facturas.emitir(e.estudianteId(), e.cursoId());   // en la misma transacción
}`,
  typescript: `export async function alInscribir(e: EstudianteInscrito) {
  await db.transaction(async tx => {
    const nuevo = await tx.query(
      \`INSERT INTO mensajes_procesados (id, consumidor) VALUES ($1, 'facturacion')
       ON CONFLICT DO NOTHING\`, [e.eventoId]);
    if (nuevo.rowCount === 0) return;           // ya procesado
    await facturas.emitir(tx, e.estudianteId, e.cursoId);
  });
}

canal.consume('facturacion.inscripciones', async msg => {
  await alInscribir(JSON.parse(msg!.content.toString()));
  canal.ack(msg!);                               // confirmar después de procesar
});`,
};

export const bulkheadExample: CodePair = {
  java: `// Resilience4j Bulkhead (semáforo)
Bulkhead recomendacionesBh = Bulkhead.of("recomendaciones", BulkheadConfig.custom()
    .maxConcurrentCalls(10)
    .maxWaitDuration(Duration.ZERO)          // no esperar: rechazar al instante
    .build());

Bulkhead pagosBh = Bulkhead.of("pagos", BulkheadConfig.custom()
    .maxConcurrentCalls(50)
    .maxWaitDuration(Duration.ofMillis(100))
    .build());

List<Curso> recomendaciones(String estudianteId) {
  try {
    return recomendacionesBh.executeSupplier(() -> cliente.recomendar(estudianteId));
  } catch (BulkheadFullException lleno) {
    return List.of();                        // degradar: la página se muestra sin recomendaciones
  }
}

// Variante con pool dedicado: ThreadPoolBulkhead.of("reportes", ...) para trabajo pesado.`,
  typescript: `// Un semáforo simple por dependencia
class Bulkhead {
  private enCurso = 0;
  constructor(private readonly max: number) {}

  async ejecutar<T>(fn: () => Promise<T>): Promise<T> {
    if (this.enCurso >= this.max) throw new BulkheadLleno();
    this.enCurso++;
    try { return await fn(); } finally { this.enCurso--; }
  }
}

const recomendacionesBh = new Bulkhead(10);
const pagosBh = new Bulkhead(50);

export async function recomendaciones(estudianteId: string): Promise<Curso[]> {
  try {
    return await recomendacionesBh.ejecutar(() =>
      cliente.recomendar(estudianteId, { signal: AbortSignal.timeout(300) }));
  } catch {
    return [];                               // degradar
  }
}`,
};

export const controlAdmisionExample: CodePair = {
  java: `// Filtro con semáforo: como mucho 200 peticiones en curso.
@Component
public class ControlAdmision extends OncePerRequestFilter {
  private final Semaphore cupos = new Semaphore(200);

  @Override
  protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
      throws IOException, ServletException {
    if (!cupos.tryAcquire()) {
      res.setStatus(503);
      res.setHeader("Retry-After", "2");
      return;                                  // rechazo inmediato, sin consumir más
    }
    try {
      chain.doFilter(req, res);
    } finally {
      cupos.release();
    }
  }
}

// Límite adaptativo: com.netflix.concurrency-limits
// Limit limit = Gradient2Limit.newBuilder().initialLimit(100).maxConcurrency(400).build();`,
  typescript: `// Middleware Express con límite de concurrencia
export function controlAdmision(max: number) {
  let enCurso = 0;
  return (req: Request, res: Response, next: NextFunction) => {
    if (enCurso >= max) {
      res.set('Retry-After', '2').status(503).json({ error: 'Servicio ocupado, intenta en unos segundos' });
      return;
    }
    enCurso++;
    res.on('close', () => { enCurso--; });
    next();
  };
}

app.use(controlAdmision(200));

// El límite de conexiones del propio servidor también cuenta:
server.maxConnections = 2000;`,
};

export const backpressureExample: CodePair = {
  java: `// Reactor: el flujo pide elementos según puede procesarlos (Reactive Streams).
Flux.fromStream(lector.filas())                  // lee bajo demanda, no todo de golpe
    .buffer(500)                                 // lotes de 500
    .concatMap(lote -> publicador.publicarLote(lote), 1)  // un lote en vuelo a la vez
    .subscribe();

// Con colas acotadas de java.util.concurrent:
BlockingQueue<Fila> cola = new ArrayBlockingQueue<>(1_000);
// Productor: cola.put(fila) se bloquea cuando la cola está llena → backpressure.
// Consumidor: cola.take()

// Con RabbitMQ: prefetch limita cuántos mensajes recibe cada consumidor sin confirmar.
// spring.rabbitmq.listener.simple.prefetch: 20`,
  typescript: `import { pipeline } from 'node:stream/promises';
import { Writable } from 'node:stream';

// Los streams de Node respetan backpressure: si el destino no acepta, el origen deja de leer.
await pipeline(
  fs.createReadStream('matriculas.csv'),
  csvParser(),
  new Writable({
    objectMode: true,
    highWaterMark: 500,                          // tamaño del búfer interno
    async write(fila, _enc, listo) {
      try {
        await publicador.publicar(fila);         // si es lento, el pipeline espera
        listo();
      } catch (e) { listo(e as Error); }
    },
  }),
);

// Consumidor de RabbitMQ: no recibir más de 20 sin confirmar.
await canal.prefetch(20);`,
};

export const degradacionExample: CodePair = {
  java: `public PaginaCurso pagina(String cursoId, String estudianteId) {
  Curso curso = catalogo.curso(cursoId);                     // esencial: si falla, error

  CompletableFuture<Optional<Valoracion>> valoracion = CompletableFuture
      .supplyAsync(() -> Optional.of(valoraciones.de(cursoId)))
      .completeOnTimeout(Optional.empty(), 300, MILLISECONDS)
      .exceptionally(e -> cacheValoraciones.ultima(cursoId)); // dato en caché

  CompletableFuture<List<Curso>> recomendados = flags.activo("recomendaciones")
      ? CompletableFuture.supplyAsync(() -> recomendador.para(estudianteId))
          .completeOnTimeout(populares.enCache(), 300, MILLISECONDS)
          .exceptionally(e -> populares.enCache())            // alternativa simple
      : CompletableFuture.completedFuture(List.of());         // kill switch

  return new PaginaCurso(curso, valoracion.join(), recomendados.join());
}`,
  typescript: `async function conAlternativa<T>(fn: () => Promise<T>, alternativa: () => T | Promise<T>, ms = 300) {
  try {
    return await Promise.race([fn(), new Promise<never>((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
  } catch {
    metricas.incrementar('degradacion', { dependencia: fn.name });
    return alternativa();
  }
}

export async function paginaCurso(cursoId: string, estudianteId: string) {
  const curso = await catalogo.curso(cursoId);                // esencial

  const [valoracion, recomendados] = await Promise.all([
    conAlternativa(() => valoraciones.de(cursoId), () => cacheValoraciones.ultima(cursoId)),
    flags.activo('recomendaciones')
      ? conAlternativa(() => recomendador.para(estudianteId), () => populares.enCache())
      : Promise.resolve([]),                                  // kill switch
  ]);

  return { curso, valoracion, recomendados };
}`,
};

export const latenciaExample: CodePair = {
  java: `// Micrometer: histograma con percentiles agregables (Prometheus)
Timer entregas = Timer.builder("plataforma.entregas.duracion")
    .description("Tiempo de procesar una entrega")
    .publishPercentileHistogram()                 // exporta los buckets
    .serviceLevelObjectives(Duration.ofMillis(500), Duration.ofSeconds(2))
    .register(registry);

ResultadoEntrega entregar(Entrega e) {
  Timer.Sample muestra = Timer.start(registry);
  String resultado = "ok";
  try {
    return servicio.entregar(e);
  } catch (RuntimeException ex) {
    resultado = "error";
    throw ex;
  } finally {
    muestra.stop(registry.timer("plataforma.entregas.duracion", "resultado", resultado));
  }
}`,
  typescript: `import { Histogram } from 'prom-client';

const duracion = new Histogram({
  name: 'plataforma_entregas_duracion_segundos',
  help: 'Tiempo de procesar una entrega',
  labelNames: ['resultado'],
  buckets: [0.05, 0.1, 0.2, 0.5, 1, 2, 4, 8],
});

export async function entregar(e: Entrega) {
  const fin = duracion.startTimer();
  try {
    const r = await servicio.entregar(e);
    fin({ resultado: 'ok' });
    return r;
  } catch (err) {
    fin({ resultado: 'error' });
    throw err;
  }
}

// PromQL: p99 global de las entregas exitosas en los últimos 5 minutos
// histogram_quantile(0.99, sum by (le) (rate(plataforma_entregas_duracion_segundos_bucket{resultado="ok"}[5m])))`,
};

export const lotesExample: CodePair = {
  java: `// JDBC batch dentro de una transacción por lote
@Transactional
public void importarLote(List<Matricula> lote) {
  jdbc.batchUpdate("""
      INSERT INTO matriculas (estudiante_rut, curso_id, periodo, estado)
      VALUES (?, ?, ?, ?)
      ON CONFLICT (estudiante_rut, curso_id, periodo) DO UPDATE SET estado = EXCLUDED.estado
      """, lote, lote.size(), (ps, m) -> {
        ps.setString(1, m.rut()); ps.setLong(2, m.cursoId());
        ps.setString(3, m.periodo()); ps.setString(4, m.estado());
      });
}

// Con reWriteBatchedInserts=true en la URL de PostgreSQL, el driver
// combina el lote en un único INSERT de varias filas.
public void importar(Stream<Matricula> filas) {
  Iterators.partition(filas.iterator(), 1_000).forEachRemaining(this::importarLote);
}`,
  typescript: `import { Readable } from 'node:stream';

async function importarLote(lote: Matricula[]) {
  const valores = lote.flatMap(m => [m.rut, m.cursoId, m.periodo, m.estado]);
  const filas = lote.map((_, i) => \`($\${i * 4 + 1}, $\${i * 4 + 2}, $\${i * 4 + 3}, $\${i * 4 + 4})\`);
  await db.query(
    \`INSERT INTO matriculas (estudiante_rut, curso_id, periodo, estado) VALUES \${filas.join(',')}
     ON CONFLICT (estudiante_rut, curso_id, periodo) DO UPDATE SET estado = EXCLUDED.estado\`,
    valores);
}

export async function importar(filas: AsyncIterable<Matricula>, tamano = 1000) {
  let lote: Matricula[] = [];
  for await (const fila of filas) {
    lote.push(fila);
    if (lote.length === tamano) { await importarLote(lote); lote = []; }
  }
  if (lote.length) await importarLote(lote);           // el resto
}`,
};

export const consumidoresExample: CodePair = {
  java: `// RabbitMQ con Spring: 3 a 10 consumidores concurrentes en esta instancia,
// y varias instancias compitiendo por la misma cola.
@RabbitListener(queues = "certificados.generar", concurrency = "3-10")
public void generar(CertificadoSolicitado s) {
  if (certificados.existe(s.solicitudId())) return;       // idempotente
  certificados.generarYEnviar(s);
}
// spring.rabbitmq.listener.simple.prefetch: 5   (reparto justo)

// Kafka: todos los consumidores con el mismo group.id se reparten las particiones.
@KafkaListener(topics = "certificados", groupId = "generador-certificados", concurrency = "6")
public void generar(ConsumerRecord<String, CertificadoSolicitado> r) {
  // La clave (estudianteId) garantiza orden por estudiante dentro de su partición.
  certificados.generarYEnviar(r.value());
}`,
  typescript: `// RabbitMQ: cada proceso abre su canal sobre la misma cola.
await canal.prefetch(5);
await canal.consume('certificados.generar', async msg => {
  const s = JSON.parse(msg!.content.toString()) as CertificadoSolicitado;
  if (!(await certificados.existe(s.solicitudId))) await certificados.generarYEnviar(s);
  canal.ack(msg!);
});

// Kafka (kafkajs): mismo groupId en todas las réplicas del servicio.
const consumidor = kafka.consumer({ groupId: 'generador-certificados' });
await consumidor.subscribe({ topic: 'certificados' });
await consumidor.run({
  partitionsConsumedConcurrently: 3,
  eachMessage: async ({ message }) => {
    await certificados.generarYEnviar(JSON.parse(message.value!.toString()));
  },
});`,
};

export const validacionLimitesExample: CodePair = {
  java: `// Bean Validation sobre un record de entrada, sin campos extra.
public record EntregaRequest(
    @NotNull @Positive Long cursoId,
    @NotBlank @Size(max = 2000) String comentario,
    @NotNull @DecimalMin("1.0") @DecimalMax("7.0") BigDecimal nota) {}

@PostMapping("/entregas")
ResponseEntity<?> entregar(@Valid @RequestBody EntregaRequest req) {
  // Aquí req ya está validado; el dominio recibe tipos, no texto.
  return ResponseEntity.status(201).body(servicio.entregar(req.cursoId(), req.comentario(), req.nota()));
}

// application.yml
// spring.jackson.deserialization.fail-on-unknown-properties: true   (rechaza "rol": "ADMIN")
// server.tomcat.max-swallow-size: 2MB
// spring.servlet.multipart.max-file-size: 50MB`,
  typescript: `import { z } from 'zod';

const EntregaRequest = z.object({
  cursoId: z.number().int().positive(),
  comentario: z.string().trim().min(1).max(2000),
  nota: z.number().min(1).max(7),
}).strict();                                     // campos desconocidos → error

app.use(express.json({ limit: '100kb' }));       // límite de tamaño del cuerpo

app.post('/entregas', (req, res) => {
  const r = EntregaRequest.safeParse(req.body);
  if (!r.success) return res.status(400).json({ errores: r.error.flatten() });
  const entrada = r.data;                         // tipada y validada
  res.status(201).json(servicio.entregar(entrada));
});`,
};

export const consultasParamExample: CodePair = {
  java: `// JDBC / Spring: los valores como parámetros
List<Curso> buscar(String texto, String orden) {
  String columna = switch (orden) {               // identificador desde lista de permitidos
    case "nombre" -> "nombre";
    case "fecha" -> "creado_en";
    default -> "nombre";
  };
  return jdbc.query(
      "SELECT id, nombre FROM cursos WHERE nombre ILIKE ? ESCAPE '\\\\' ORDER BY " + columna + " LIMIT 50",
      mapper,
      "%" + escaparLike(texto) + "%");
}

// JPA: parámetros con nombre
em.createQuery("SELECT c FROM Curso c WHERE c.nombre = :nombre", Curso.class)
  .setParameter("nombre", texto)
  .getResultList();

// MAL: em.createQuery("SELECT c FROM Curso c WHERE c.nombre = '" + texto + "'")`,
  typescript: `// node-postgres: $1, $2…
const ORDEN = { nombre: 'nombre', fecha: 'creado_en' } as const;

export async function buscar(texto: string, orden: keyof typeof ORDEN = 'nombre') {
  const columna = ORDEN[orden] ?? 'nombre';           // lista de permitidos
  const { rows } = await db.query(
    \`SELECT id, nombre FROM cursos WHERE nombre ILIKE $1 ESCAPE '\\\\' ORDER BY \${columna} LIMIT 50\`,
    [\`%\${escaparLike(texto)}%\`]);
  return rows;
}

// Prisma: la plantilla etiquetada parametriza automáticamente
await prisma.$queryRaw\`SELECT id FROM cursos WHERE nombre = \${texto}\`;
// MAL: prisma.$queryRawUnsafe(\`SELECT id FROM cursos WHERE nombre = '\${texto}'\`)`,
};

export const codificacionSalidaExample: CodePair = {
  java: `<!-- Thymeleaf: th:text codifica; th:utext NO -->
<p th:text="\${comentario.texto}">…</p>
<a th:href="@{/perfil/{id}(id=\${comentario.autorId})}" th:text="\${comentario.autor}">…</a>

// Si se permite formato (negritas, enlaces), sanear al mostrar:
PolicyFactory politica = new HtmlPolicyBuilder()
    .allowElements("b", "i", "p", "ul", "li", "a")
    .allowUrlProtocols("https")
    .allowAttributes("href").onElements("a")
    .requireRelNofollowOnLinks()
    .toFactory();
String seguro = politica.sanitize(comentario.html());

// Cabecera de defensa en profundidad
// Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'none'`,
  typescript: `// React codifica por defecto
export function Comentario({ c }: { c: Comentario }) {
  return <p>{c.texto}</p>;                         // seguro: se muestra como texto
}

// Con formato permitido: sanear antes de usar la vía de escape
import DOMPurify from 'dompurify';
export function ComentarioEnriquecido({ html }: { html: string }) {
  const limpio = DOMPurify.sanitize(html, { ALLOWED_TAGS: ['b', 'i', 'p', 'ul', 'li', 'a'], ALLOWED_ATTR: ['href'] });
  return <div dangerouslySetInnerHTML={{ __html: limpio }} />;
}

// URLs del usuario: solo https
const enlaceSeguro = (url: string) => {
  try { return new URL(url).protocol === 'https:' ? url : '#'; } catch { return '#'; }
};

// MAL: elemento.innerHTML = comentario.texto;`,
};

export const controlAccesoExample: CodePair = {
  java: `@Component
public class PoliticaEntregas {
  public boolean puedeVer(Usuario u, Entrega e) {
    return e.estudianteId().equals(u.id())                             // dueño
        || cursos.esDocente(u.id(), e.cursoId())                       // relación
        || u.tieneRol(Rol.ADMIN_UNIVERSIDAD) && u.universidadId().equals(e.universidadId());
  }
  public boolean puedeCalificar(Usuario u, Entrega e) {
    return cursos.esDocente(u.id(), e.cursoId())
        && periodos.calificacionAbierta(e.cursoId(), reloj.instant());  // atributo de contexto
  }
}

@GetMapping("/entregas/{id}")
EntregaDto ver(@PathVariable long id, @AuthenticationPrincipal Usuario u) {
  Entrega e = entregas.buscar(id).orElseThrow(NoEncontrada::new);
  if (!politica.puedeVer(u, e)) throw new NoEncontrada();               // 404, sin revelar existencia
  return EntregaDto.de(e);
}

// Para listas, filtrar en la consulta:
// SELECT … FROM entregas WHERE curso_id IN (SELECT curso_id FROM docentes_curso WHERE docente_id = ?)`,
  typescript: `export const politicaEntregas = {
  puedeVer: async (u: Usuario, e: Entrega) =>
    e.estudianteId === u.id ||
    (await cursos.esDocente(u.id, e.cursoId)) ||
    (u.roles.includes('ADMIN_UNIVERSIDAD') && u.universidadId === e.universidadId),

  puedeCalificar: async (u: Usuario, e: Entrega) =>
    (await cursos.esDocente(u.id, e.cursoId)) && (await periodos.calificacionAbierta(e.cursoId, new Date())),
};

app.get('/entregas/:id', autenticado, async (req, res) => {
  const e = await entregas.buscar(Number(req.params.id));
  if (!e || !(await politicaEntregas.puedeVer(req.usuario, e))) return res.sendStatus(404);
  res.json(aDto(e));
});

// Con un servicio ReBAC (OpenFGA):
// await fga.check({ user: \`user:\${u.id}\`, relation: 'calificador', object: \`entrega:\${e.id}\` })`,
};

export const hashContrasenasExample: CodePair = {
  java: `// Spring Security: Argon2 con parámetros de OWASP, y delegación para migrar formatos antiguos.
PasswordEncoder argon2 = new Argon2PasswordEncoder(16, 32, 1, 19 * 1024, 2);
// salt 16 B, hash 32 B, paralelismo 1, memoria 19 MiB, 2 iteraciones

Map<String, PasswordEncoder> codificadores = Map.of(
    "argon2", argon2,
    "bcrypt", new BCryptPasswordEncoder());                // hashes antiguos
DelegatingPasswordEncoder encoder = new DelegatingPasswordEncoder("argon2", codificadores);

// Registro
usuario.setHash(encoder.encode(contrasena));               // "{argon2}$argon2id$v=19$…"

// Inicio de sesión
if (!encoder.matches(contrasena, usuario.getHash())) throw new CredencialesInvalidas();
if (encoder.upgradeEncoding(usuario.getHash())) {
  usuario.setHash(encoder.encode(contrasena));             // rehacer con el algoritmo y costo actuales
}`,
  typescript: `import argon2 from 'argon2';

const OPCIONES = { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 };

export async function registrar(email: string, contrasena: string) {
  const hash = await argon2.hash(contrasena, OPCIONES);    // incluye sal y parámetros
  await usuarios.crear({ email, hash });
}

export async function iniciarSesion(email: string, contrasena: string) {
  const u = await usuarios.porEmail(email);
  // Verificar también si no existe, con un hash ficticio, para no revelar por tiempo qué correos existen.
  const ok = await argon2.verify(u?.hash ?? HASH_FICTICIO, contrasena);
  if (!u || !ok) throw new CredencialesInvalidas();
  if (argon2.needsRehash(u.hash, OPCIONES)) {
    await usuarios.actualizarHash(u.id, await argon2.hash(contrasena, OPCIONES));
  }
  return u;
}`,
};

export const sesionesExample: CodePair = {
  java: `// Spring Security + Spring Session (Redis)
@Bean
SecurityFilterChain seguridad(HttpSecurity http) throws Exception {
  return http
      .sessionManagement(s -> s
          .sessionFixation(f -> f.changeSessionId())        // nuevo id al iniciar sesión
          .maximumSessions(5))
      .logout(l -> l.logoutUrl("/logout").invalidateHttpSession(true).deleteCookies("__Host-sid"))
      .csrf(Customizer.withDefaults())
      .build();
}

// application.yml
// server.servlet.session.timeout: 30m
// server.servlet.session.cookie: { name: __Host-sid, secure: true, http-only: true, same-site: lax }
// spring.session.redis.namespace: plataforma:sesiones

// Al cambiar la contraseña: cerrar todas las sesiones del usuario
sesiones.findByPrincipalName(usuario.email()).keySet().forEach(sesiones::deleteById);`,
  typescript: `import session from 'express-session';
import { RedisStore } from 'connect-redis';

app.set('trust proxy', 1);
app.use(session({
  store: new RedisStore({ client: redis, prefix: 'sesiones:' }),
  name: '__Host-sid',
  secret: process.env.SESSION_SECRET!,
  resave: false,
  saveUninitialized: false,
  rolling: true,                                        // renovar expiración con actividad
  cookie: { secure: true, httpOnly: true, sameSite: 'lax', maxAge: 30 * 60 * 1000 },
}));

app.post('/login', async (req, res, next) => {
  const u = await iniciarSesion(req.body.email, req.body.contrasena);
  req.session.regenerate(err => {                        // evita fijación de sesión
    if (err) return next(err);
    req.session.usuarioId = u.id;
    req.session.creadaEn = Date.now();                   // para la expiración absoluta
    res.sendStatus(204);
  });
});

app.post('/logout', (req, res) => req.session.destroy(() => res.clearCookie('__Host-sid').sendStatus(204)));`,
};

export const secretosExample: CodePair = {
  java: `// Spring Cloud AWS: los secretos se cargan como propiedades al arrancar.
// application.yml (sin valores secretos)
// spring.config.import: aws-secretsmanager:/plataforma/prod/db
// spring.datasource.username: \${username}
// spring.datasource.password: \${password}

// Con Vault y credenciales dinámicas de base de datos:
// spring.cloud.vault.database.enabled: true
// spring.cloud.vault.database.role: plataforma-api      → usuario temporal con TTL de 1 h

// Nunca registrar el valor:
log.info("Conectando a la base como {}", props.getUsername());   // el usuario sí, la contraseña no`,
  typescript: `import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';

const sm = new SecretsManagerClient({});            // usa el rol de la tarea, sin claves en el código
let cache: { valor: Credenciales; vence: number } | undefined;

export async function credencialesBD(): Promise<Credenciales> {
  if (cache && cache.vence > Date.now()) return cache.valor;
  const r = await sm.send(new GetSecretValueCommand({ SecretId: 'plataforma/prod/db' }));
  const valor = JSON.parse(r.SecretString!) as Credenciales;
  cache = { valor, vence: Date.now() + 5 * 60_000 }; // releer cada 5 min: soporta rotación
  return valor;
}

// .gitignore: .env
// CI: gitleaks detect --redact  (falla si encuentra un secreto en el commit)`,
};

export const phantomTokenExample: CodePair = {
  java: `// Servicio interno (Spring Security Resource Server): valida el JWT emitido para uso interno.
// application.yml
// spring.security.oauth2.resourceserver.jwt.issuer-uri: https://auth.plataforma.cl
// spring.security.oauth2.resourceserver.jwt.audiences: plataforma-interna

@Bean
SecurityFilterChain api(HttpSecurity http) throws Exception {
  return http
      .authorizeHttpRequests(a -> a.anyRequest().authenticated())
      .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
      .build();
}

// En el gateway (Spring Cloud Gateway), un filtro que:
// 1) lee el token opaco, 2) consulta /introspect (con caché por hash del token),
// 3) reemplaza Authorization por el JWT recibido.`,
  typescript: `// Gateway: intercambio opaco → JWT con caché corta
const cache = new LRUCache<string, { jwt: string }>({ max: 50_000, ttl: 60_000 });

app.use(async (req, res, next) => {
  const opaco = req.header('Authorization')?.replace(/^Bearer /, '');
  if (!opaco) return res.sendStatus(401);
  const clave = sha256(opaco);
  let entrada = cache.get(clave);
  if (!entrada) {
    const r = await fetch('https://auth.plataforma.cl/oauth2/introspect', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/jwt', Authorization: credencialesGateway },
      body: new URLSearchParams({ token: opaco }),
    });
    if (!r.ok) return res.sendStatus(401);              // inactivo o revocado
    entrada = { jwt: await r.text() };
    cache.set(clave, entrada);
  }
  req.headers.authorization = \`Bearer \${entrada.jwt}\`;
  next();                                               // proxy hacia el servicio interno
});

// Servicio interno: validación local con jose
const { payload } = await jwtVerify(jwt, JWKS, { issuer: 'https://auth.plataforma.cl', audience: 'plataforma-interna' });`,
};

export const instrumentacionExample: CodePair = {
  java: `// La auto-instrumentación del agente de OpenTelemetry cubre HTTP, JDBC y mensajería:
// java -javaagent:opentelemetry-javaagent.jar -Dotel.service.name=notas -jar notas.jar

@Service
class PublicarNotas {
  private final Counter publicadas;
  private final Tracer tracer;

  PublicarNotas(MeterRegistry registry, OpenTelemetry otel) {
    this.publicadas = Counter.builder("notas.publicadas").register(registry);
    this.tracer = otel.getTracer("plataforma.notas");
  }

  void publicar(long cursoId, List<Nota> notas) {
    Span span = tracer.spanBuilder("publicar-notas").setAttribute("curso.id", cursoId).startSpan();
    try (Scope s = span.makeCurrent()) {
      repositorio.guardar(notas);
      publicadas.increment(notas.size());
      log.atInfo().addKeyValue("curso_id", cursoId).addKeyValue("cantidad", notas.size())
         .log("notas publicadas");                         // trace_id se añade solo al log (MDC)
    } catch (RuntimeException e) {
      span.recordException(e);
      span.setStatus(StatusCode.ERROR);
      throw e;
    } finally {
      span.end();
    }
  }
}`,
  typescript: `// tracing.ts, cargado antes que la aplicación: node --import ./tracing.js server.js
import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
new NodeSDK({ serviceName: 'notas', instrumentations: [getNodeAutoInstrumentations()] }).start();

// publicar-notas.ts
import { trace, metrics, SpanStatusCode } from '@opentelemetry/api';
import pino from 'pino';

const tracer = trace.getTracer('plataforma.notas');
const publicadas = metrics.getMeter('plataforma.notas').createCounter('notas.publicadas');
const log = pino();                                    // con pino-opentelemetry, añade trace_id

export async function publicar(cursoId: number, notas: Nota[]) {
  return tracer.startActiveSpan('publicar-notas', { attributes: { 'curso.id': cursoId } }, async span => {
    try {
      await repositorio.guardar(notas);
      publicadas.add(notas.length);
      log.info({ curso_id: cursoId, cantidad: notas.length }, 'notas publicadas');
    } catch (e) {
      span.recordException(e as Error);
      span.setStatus({ code: SpanStatusCode.ERROR });
      throw e;
    } finally {
      span.end();
    }
  });
}`,
};

export const healthCheckExample: CodePair = {
  java: `// Spring Boot Actuator: grupos de liveness y readiness
// application.yml
// management.endpoint.health.probes.enabled: true
// management.endpoint.health.group.liveness.include: livenessState
// management.endpoint.health.group.readiness.include: readinessState, db
// management.endpoint.health.show-details: never        (no exponer detalles)
// management.health.mail.enabled: false                  (el correo no decide la salud)

// Durante el apagado, Spring marca la instancia como no lista automáticamente:
// server.shutdown: graceful
// spring.lifecycle.timeout-per-shutdown-phase: 20s

// Kubernetes (deployment.yaml)
// livenessProbe:  { httpGet: { path: /actuator/health/liveness,  port: 8080 }, periodSeconds: 10, failureThreshold: 3 }
// readinessProbe: { httpGet: { path: /actuator/health/readiness, port: 8080 }, periodSeconds: 5 }
// startupProbe:   { httpGet: { path: /actuator/health/readiness, port: 8080 }, periodSeconds: 5, failureThreshold: 30 }`,
  typescript: `let listo = false;
let apagando = false;

app.get('/health/live', (_req, res) => res.sendStatus(200));     // solo: el proceso responde

app.get('/health/ready', async (_req, res) => {
  if (!listo || apagando) return res.sendStatus(503);
  try {
    await db.query('SELECT 1');                                   // dependencia esencial y propia
    res.sendStatus(200);
  } catch {
    res.sendStatus(503);
  }
});

await precargarCaches();
listo = true;

process.on('SIGTERM', () => {
  apagando = true;                                                // dejar de recibir tráfico
  setTimeout(() => server.close(() => process.exit(0)), 10_000);  // terminar lo que está en curso
});`,
};

export const configExternaExample: CodePair = {
  java: `@ConfigurationProperties(prefix = "plataforma")
@Validated
public record ConfigPlataforma(
    @NotNull URI urlCatalogo,
    @NotNull @DurationMin(millis = 100) Duration timeoutCatalogo,
    @Min(1) @Max(200) int maxConexiones,
    Map<String, Boolean> flags) {}

// application.yml: solo valores por defecto razonables y referencias a variables
// plataforma:
//   url-catalogo: \${URL_CATALOGO}                # obligatoria, sin valor por defecto
//   timeout-catalogo: \${TIMEOUT_CATALOGO:500ms}
//   max-conexiones: \${MAX_CONEXIONES:30}
// spring.datasource.url: \${URL_BASE}

// Si URL_CATALOGO falta o MAX_CONEXIONES = 0, la aplicación no arranca y dice por qué.`,
  typescript: `import { z } from 'zod';

const Esquema = z.object({
  URL_BASE: z.string().url(),
  URL_CATALOGO: z.string().url(),
  TIMEOUT_CATALOGO_MS: z.coerce.number().int().min(100).default(500),
  MAX_CONEXIONES: z.coerce.number().int().min(1).max(200).default(30),
  FLAG_RECOMENDACIONES: z.enum(['on', 'off']).default('off'),
});

const r = Esquema.safeParse(process.env);
if (!r.success) {
  console.error('Configuración inválida:', r.error.flatten().fieldErrors);
  process.exit(1);                                   // fallar al arrancar, no en la primera petición
}
export const config = Object.freeze(r.data);`,
};

