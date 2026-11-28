// Ejemplos de Diseño y arquitectura sobre la plataforma de cursos.
// Java 17 o posterior y TypeScript 5.
import type {CodePair} from './design';

export const mvcExample: CodePair = {
  java: `// Controlador (Spring MVC): traduce HTTP a llamadas al modelo.
@Controller
@RequestMapping("/cursos")
class CursoController {
  private final Inscripciones inscripciones;   // modelo / servicio

  CursoController(Inscripciones inscripciones) { this.inscripciones = inscripciones; }

  @GetMapping("/{id}")
  String ver(@PathVariable String id, Model vista) {
    Curso curso = inscripciones.curso(id);
    vista.addAttribute("curso", curso);
    vista.addAttribute("puedeInscribirse", curso.cuposLibres() > 0);
    return "curso/detalle";                      // nombre de la vista
  }

  @PostMapping("/{id}/inscripciones")
  String inscribir(@PathVariable String id, @AuthenticationPrincipal Estudiante e,
                   RedirectAttributes flash) {
    try {
      inscripciones.inscribir(e.id(), id);
      flash.addFlashAttribute("mensaje", "¡Listo! Ya estás inscrito.");
    } catch (SinCupos ex) {
      flash.addFlashAttribute("error", "Ya no quedan cupos.");
    }
    return "redirect:/cursos/" + id;
  }
}

// Vista (Thymeleaf): solo presenta lo que recibe.
// <h1 th:text="\${curso.titulo}"></h1>
// <p th:text="|\${curso.cuposLibres} cupos libres|"></p>
// <form th:if="\${puedeInscribirse}" method="post"
//       th:action="@{/cursos/{id}/inscripciones(id=\${curso.id})}">
//   <button>Inscribirme</button>
// </form>`,
  typescript: `// Controlador (Express): traduce HTTP a llamadas al modelo.
router.get('/cursos/:id', async (req, res) => {
  const curso = await inscripciones.curso(req.params.id);
  res.render('curso/detalle', {
    curso,
    puedeInscribirse: curso.cuposLibres > 0,
  });
});

router.post('/cursos/:id/inscripciones', async (req, res) => {
  try {
    await inscripciones.inscribir(req.user.id, req.params.id);
    req.flash('mensaje', '¡Listo! Ya estás inscrito.');
  } catch (e) {
    if (!(e instanceof SinCupos)) throw e;
    req.flash('error', 'Ya no quedan cupos.');
  }
  res.redirect(\`/cursos/\${req.params.id}\`);
});

// Vista (plantilla): solo presenta lo que recibe.
// <h1><%= curso.titulo %></h1>
// <p><%= curso.cuposLibres %> cupos libres</p>
// <% if (puedeInscribirse) { %>
//   <form method="post" action="/cursos/<%= curso.id %>/inscripciones">
//     <button>Inscribirme</button>
//   </form>
// <% } %>`,
};

export const mvpExample: CodePair = {
  java: `interface VistaInscripcion {
  void mostrarCurso(String titulo, int cupos);
  void resaltarUltimosCupos(boolean resaltar);
  void habilitarInscripcion(boolean habilitado);
  void mostrarCargando(boolean cargando);
  void mostrarMensaje(String mensaje);
}

final class PresentadorInscripcion {
  private final VistaInscripcion vista;
  private final Inscripciones modelo;
  private final String cursoId;

  PresentadorInscripcion(VistaInscripcion vista, Inscripciones modelo, String cursoId) {
    this.vista = vista; this.modelo = modelo; this.cursoId = cursoId;
  }

  void alIniciar() {
    Curso c = modelo.curso(cursoId);
    vista.mostrarCurso(c.titulo(), c.cuposLibres());
    vista.resaltarUltimosCupos(c.cuposLibres() > 0 && c.cuposLibres() <= 3);
    vista.habilitarInscripcion(c.cuposLibres() > 0);
  }

  void alPulsarInscribirme(String estudianteId) {
    vista.mostrarCargando(true);
    try {
      modelo.inscribir(estudianteId, cursoId);
      vista.mostrarMensaje("¡Listo! Ya estás inscrito.");
    } catch (SinCupos e) {
      vista.mostrarMensaje("Ya no quedan cupos.");
      vista.habilitarInscripcion(false);
    } finally {
      vista.mostrarCargando(false);
    }
  }
}

// Test: una vista falsa basta.
@Test void deshabilitaSiNoHayCupos() {
  var vista = mock(VistaInscripcion.class);
  new PresentadorInscripcion(vista, modeloCon(0), "ds-101").alIniciar();
  verify(vista).habilitarInscripcion(false);
}`,
  typescript: `interface VistaInscripcion {
  mostrarCurso(titulo: string, cupos: number): void;
  resaltarUltimosCupos(resaltar: boolean): void;
  habilitarInscripcion(habilitado: boolean): void;
  mostrarCargando(cargando: boolean): void;
  mostrarMensaje(mensaje: string): void;
}

class PresentadorInscripcion {
  constructor(
    private readonly vista: VistaInscripcion,
    private readonly modelo: Inscripciones,
    private readonly cursoId: string,
  ) {}

  async alIniciar() {
    const c = await this.modelo.curso(this.cursoId);
    this.vista.mostrarCurso(c.titulo, c.cuposLibres);
    this.vista.resaltarUltimosCupos(c.cuposLibres > 0 && c.cuposLibres <= 3);
    this.vista.habilitarInscripcion(c.cuposLibres > 0);
  }

  async alPulsarInscribirme(estudianteId: string) {
    this.vista.mostrarCargando(true);
    try {
      await this.modelo.inscribir(estudianteId, this.cursoId);
      this.vista.mostrarMensaje('¡Listo! Ya estás inscrito.');
    } catch (e) {
      if (!(e instanceof SinCupos)) throw e;
      this.vista.mostrarMensaje('Ya no quedan cupos.');
      this.vista.habilitarInscripcion(false);
    } finally {
      this.vista.mostrarCargando(false);
    }
  }
}`,
};

export const mvvmExample: CodePair = {
  java: `// Android con Jetpack: el ViewModel expone un StateFlow inmutable.
record EstadoInscripcion(String titulo, int cupos, boolean cargando, String mensaje) {
  boolean puedeInscribirse() { return cupos > 0 && !cargando; }
  boolean ultimosCupos() { return cupos > 0 && cupos <= 3; }
}

public final class InscripcionViewModel extends ViewModel {
  private final MutableStateFlow<EstadoInscripcion> estado;
  private final Inscripciones modelo;
  private final String cursoId;

  public InscripcionViewModel(Inscripciones modelo, String cursoId) {
    this.modelo = modelo; this.cursoId = cursoId;
    Curso c = modelo.curso(cursoId);
    this.estado = StateFlowKt.MutableStateFlow(
        new EstadoInscripcion(c.titulo(), c.cuposLibres(), false, null));
  }

  public StateFlow<EstadoInscripcion> estado() { return estado; }

  public void inscribir(String estudianteId) {
    var e = estado.getValue();
    estado.setValue(new EstadoInscripcion(e.titulo(), e.cupos(), true, null));
    try {
      modelo.inscribir(estudianteId, cursoId);
      estado.setValue(new EstadoInscripcion(e.titulo(), e.cupos() - 1, false, "¡Listo!"));
    } catch (SinCupos ex) {
      estado.setValue(new EstadoInscripcion(e.titulo(), 0, false, "Ya no quedan cupos."));
    }
  }
}
// La vista observa estado() y se redibuja; no contiene lógica.`,
  typescript: `// Vue 3: el ViewModel es un composable con estado reactivo.
import { ref, computed } from 'vue';

export function useInscripcion(modelo: Inscripciones, cursoId: string) {
  const titulo = ref('');
  const cupos = ref(0);
  const cargando = ref(false);
  const mensaje = ref<string | null>(null);

  const puedeInscribirse = computed(() => cupos.value > 0 && !cargando.value);
  const ultimosCupos = computed(() => cupos.value > 0 && cupos.value <= 3);

  async function cargar() {
    const c = await modelo.curso(cursoId);
    titulo.value = c.titulo;
    cupos.value = c.cuposLibres;
  }

  async function inscribir(estudianteId: string) {
    cargando.value = true;
    try {
      await modelo.inscribir(estudianteId, cursoId);
      cupos.value -= 1;
      mensaje.value = '¡Listo! Ya estás inscrito.';
    } catch (e) {
      if (!(e instanceof SinCupos)) throw e;
      cupos.value = 0;
      mensaje.value = 'Ya no quedan cupos.';
    } finally {
      cargando.value = false;
    }
  }

  return { titulo, cupos, cargando, mensaje, puedeInscribirse, ultimosCupos, cargar, inscribir };
}

// Vista: <button :disabled="!puedeInscribirse" @click="inscribir(yo.id)">Inscribirme</button>`,
};

export const unidirectionalExample: CodePair = {
  java: `// MVI en Java: intenciones, estado inmutable y un reductor puro.
sealed interface Intencion permits Cargar, PulsarInscribirme, InscripcionOk, InscripcionFallo {}
record Cargar(String cursoId) implements Intencion {}
record PulsarInscribirme() implements Intencion {}
record InscripcionOk() implements Intencion {}
record InscripcionFallo(String motivo) implements Intencion {}

record Estado(int cupos, boolean cargando, String mensaje) {
  static final Estado INICIAL = new Estado(0, false, null);
}

final class Reductor {
  static Estado reducir(Estado s, Intencion i) {
    return switch (i) {
      case Cargar c -> s;
      case PulsarInscribirme p -> new Estado(s.cupos(), true, null);
      case InscripcionOk ok -> new Estado(s.cupos() - 1, false, "¡Listo!");
      case InscripcionFallo f -> new Estado(s.cupos(), false, f.motivo());
    };
  }
}

// Efecto: escucha intenciones y produce otras con el resultado.
final class EfectoInscripcion {
  Intencion ejecutar(PulsarInscribirme p, String estudianteId, String cursoId) {
    try { modelo.inscribir(estudianteId, cursoId); return new InscripcionOk(); }
    catch (SinCupos e) { return new InscripcionFallo("Ya no quedan cupos."); }
  }
}`,
  typescript: `// Redux Toolkit
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const inscribir = createAsyncThunk(
  'inscripcion/inscribir',
  async ({ estudianteId, cursoId }: { estudianteId: string; cursoId: string },
         { rejectWithValue }) => {
    try {
      await api.inscribir(estudianteId, cursoId);         // efecto
    } catch (e) {
      return rejectWithValue(e instanceof SinCupos ? 'Ya no quedan cupos.' : 'Error');
    }
  },
);

type Estado = { cupos: number; cargando: boolean; mensaje: string | null };

const inscripcion = createSlice({
  name: 'inscripcion',
  initialState: { cupos: 0, cargando: false, mensaje: null } as Estado,
  reducers: {},
  extraReducers: b => b
    .addCase(inscribir.pending, s => { s.cargando = true; s.mensaje = null; })
    .addCase(inscribir.fulfilled, s => { s.cargando = false; s.cupos -= 1; s.mensaje = '¡Listo!'; })
    .addCase(inscribir.rejected, (s, a) => { s.cargando = false; s.mensaje = a.payload as string; }),
});

// Vista (React): lee el estado y despacha acciones.
// const { cupos, cargando } = useSelector(s => s.inscripcion);
// <button disabled={cupos === 0 || cargando}
//         onClick={() => dispatch(inscribir({ estudianteId, cursoId }))}>`,
};

export const hexagonalExample: CodePair = {
  java: `// núcleo/puertos de salida
public interface Secciones { Optional<Seccion> buscar(SeccionId id); void guardar(Seccion s); }
public interface Cobros { ResultadoCobro cobrar(EstudianteId e, Dinero monto, String claveIdempotencia); }

// núcleo/puerto de entrada + caso de uso
public class InscribirEstudiante {
  private final Secciones secciones; private final Cobros cobros;
  public InscribirEstudiante(Secciones secciones, Cobros cobros) { this.secciones = secciones; this.cobros = cobros; }

  public Resultado ejecutar(InscribirComando c) {
    Seccion s = secciones.buscar(c.seccion()).orElseThrow(() -> new SeccionNoExiste(c.seccion()));
    Inscripcion i = s.inscribir(c.estudiante());
    if (i.requierePago()) cobros.cobrar(c.estudiante(), s.precio(), c.claveIdempotencia());
    secciones.guardar(s);
    return Resultado.de(i);
  }
}

// adaptador de entrada: HTTP
@RestController
class InscripcionHttp {
  private final InscribirEstudiante caso;
  @PostMapping("/secciones/{id}/inscripciones")
  ResponseEntity<?> inscribir(@PathVariable String id, @AuthenticationPrincipal Usuario u,
                              @RequestHeader("Idempotency-Key") String clave) {
    return ResponseEntity.status(201).body(caso.ejecutar(new InscribirComando(new SeccionId(id), u.id(), clave)));
  }
}

// adaptador de entrada: importación CSV (otro canal, mismo caso de uso)
class ImportacionInscripciones {
  void importar(Path csv) { leer(csv).forEach(fila -> caso.ejecutar(fila.aComando())); }
}

// prueba: el núcleo con adaptadores en memoria
var caso = new InscribirEstudiante(new SeccionesEnMemoria(seccionConCupo(1)), (e, m, k) -> ResultadoCobro.aceptado());`,
  typescript: `// núcleo/puertos.ts
export interface Secciones { buscar(id: SeccionId): Promise<Seccion | null>; guardar(s: Seccion): Promise<void>; }
export interface Cobros { cobrar(e: EstudianteId, monto: Dinero, clave: string): Promise<ResultadoCobro>; }

// núcleo/inscribir-estudiante.ts
export const inscribirEstudiante = (secciones: Secciones, cobros: Cobros) =>
  async (c: InscribirComando) => {
    const s = await secciones.buscar(c.seccionId);
    if (!s) throw new SeccionNoExiste(c.seccionId);
    const i = s.inscribir(c.estudianteId);
    if (i.requierePago) await cobros.cobrar(c.estudianteId, s.precio, c.claveIdempotencia);
    await secciones.guardar(s);
    return i;
  };

// adaptadores/http.ts
router.post('/secciones/:id/inscripciones', async (req, res) =>
  res.status(201).json(await inscribir({ seccionId: req.params.id, estudianteId: req.usuario.id,
                                         claveIdempotencia: req.header('Idempotency-Key')! })));

// main.ts — composición: aquí se eligen los adaptadores
const inscribir = inscribirEstudiante(new SeccionesPostgres(pool), new CobrosTransbank(config));

// prueba
const caso = inscribirEstudiante(new SeccionesEnMemoria([seccionConCupo(1)]), { cobrar: async () => ({ aceptado: true }) });`,
};

export const repositoryExample: CodePair = {
  java: `// dominio
public interface Secciones {
  Optional<Seccion> buscar(SeccionId id);
  List<Seccion> abiertasEn(PeriodoAcademico periodo);
  void guardar(Seccion seccion);
}

// infraestructura: Spring Data como detalle
interface SeccionJpaRepository extends JpaRepository<SeccionEntity, String> {
  List<SeccionEntity> findByPeriodoAndEstado(String periodo, String estado);
}

@Repository
class SeccionesJpa implements Secciones {
  private final SeccionJpaRepository jpa;
  private final SeccionMapper mapper;

  public Optional<Seccion> buscar(SeccionId id) { return jpa.findById(id.valor()).map(mapper::aDominio); }
  public List<Seccion> abiertasEn(PeriodoAcademico p) {
    return jpa.findByPeriodoAndEstado(p.codigo(), "ABIERTA").stream().map(mapper::aDominio).toList();
  }
  public void guardar(Seccion s) { jpa.save(mapper.aEntidad(s)); }
}

// pruebas
class SeccionesEnMemoria implements Secciones {
  private final Map<SeccionId, Seccion> datos = new HashMap<>();
  public Optional<Seccion> buscar(SeccionId id) { return Optional.ofNullable(datos.get(id)); }
  public List<Seccion> abiertasEn(PeriodoAcademico p) {
    return datos.values().stream().filter(s -> s.periodo().equals(p) && s.abierta()).toList();
  }
  public void guardar(Seccion s) { datos.put(s.id(), s); }
}`,
  typescript: `// dominio
export interface Secciones {
  buscar(id: SeccionId): Promise<Seccion | null>;
  abiertasEn(periodo: PeriodoAcademico): Promise<Seccion[]>;
  guardar(s: Seccion): Promise<void>;
}

// infraestructura (Prisma como detalle)
export class SeccionesPrisma implements Secciones {
  constructor(private readonly db: PrismaClient) {}
  async buscar(id: SeccionId) {
    const fila = await this.db.seccion.findUnique({ where: { id }, include: { inscripciones: true } });
    return fila ? aDominio(fila) : null;
  }
  async abiertasEn(p: PeriodoAcademico) {
    const filas = await this.db.seccion.findMany({ where: { periodo: p, estado: 'ABIERTA' }, include: { inscripciones: true } });
    return filas.map(aDominio);
  }
  async guardar(s: Seccion) { await this.db.$transaction(aOperaciones(s)); }
}

// pruebas
export class SeccionesEnMemoria implements Secciones {
  private datos = new Map<SeccionId, Seccion>();
  async buscar(id: SeccionId) { return this.datos.get(id) ?? null; }
  async abiertasEn(p: PeriodoAcademico) { return [...this.datos.values()].filter(s => s.periodo === p && s.abierta); }
  async guardar(s: Seccion) { this.datos.set(s.id, s); }
}`,
};

export const dtoExample: CodePair = {
  java: `// Entrada: forma y validación
public record ActualizarPerfilRequest(
    @NotBlank @Size(max = 80) String nombre,
    @Email String correoAlternativo) {}

// Salida: solo lo que el cliente necesita
public record EstudiantePerfilDto(String id, String nombre, String correo, String carrera) {
  public static EstudiantePerfilDto de(Estudiante e) {
    return new EstudiantePerfilDto(e.id().valor(), e.nombre().completo(), e.correo().valor(), e.carrera().nombre());
  }
}

@GetMapping("/estudiantes/me")
EstudiantePerfilDto perfil(@AuthenticationPrincipal Usuario u) {
  return EstudiantePerfilDto.de(estudiantes.buscar(u.id()).orElseThrow());
}

// Proyección de lectura: la base devuelve directamente el DTO, sin cargar la entidad
@Query("select new plataforma.api.CursoResumenDto(c.id, c.nombre, c.creditos) from Curso c where c.periodo = :p")
List<CursoResumenDto> resumenes(String p);`,
  typescript: `// Salida: un tipo explícito y una función de mapeo
export interface EstudiantePerfilDto {
  id: string;
  nombre: string;
  correo: string;
  carrera: string;
}

export const aPerfilDto = (e: Estudiante): EstudiantePerfilDto => ({
  id: e.id,
  nombre: e.nombre.completo,
  correo: e.correo.valor,
  carrera: e.carrera.nombre,
});

app.get('/estudiantes/me', async (req, res) => {
  const e = await estudiantes.buscar(req.usuario.id);
  res.json(aPerfilDto(e!));                  // nunca res.json(e)
});

// Entrada: esquema que valida y tipa
export const ActualizarPerfilRequest = z.object({
  nombre: z.string().trim().min(1).max(80),
  correoAlternativo: z.string().email().optional(),
}).strict();`,
};

export const serviceLayerExample: CodePair = {
  java: `@Service
public class InscripcionServicio {
  private final Secciones secciones;
  private final HistorialesAcademicos historiales;
  private final ElegibilidadInscripcion elegibilidad;     // servicio de dominio
  private final Autorizacion autorizacion;
  private final EventPublisher eventos;

  @Transactional
  public ResultadoInscripcion inscribir(InscribirComando c, Usuario quien) {
    autorizacion.exigir(quien.puedeInscribir(c.estudiante()));

    Seccion seccion = secciones.buscar(c.seccion()).orElseThrow(() -> new SeccionNoExiste(c.seccion()));
    HistorialAcademico historial = historiales.de(c.estudiante());

    Resultado r = elegibilidad.evaluar(historial, seccion);   // regla en el dominio
    if (!r.elegible()) return ResultadoInscripcion.rechazada(r.motivo());

    Inscripcion i = seccion.inscribir(c.estudiante());        // regla en el agregado
    secciones.guardar(seccion);
    seccion.extraerEventos().forEach(eventos::publish);
    return ResultadoInscripcion.de(i);
  }
}
// Web, app móvil e importación llaman a inscribir(): la regla de prerrequisitos se aplica en los tres.`,
  typescript: `export class InscripcionServicio {
  constructor(
    private readonly db: Db,
    private readonly secciones: Secciones,
    private readonly historiales: HistorialesAcademicos,
    private readonly eventos: Publicador,
  ) {}

  async inscribir(c: InscribirComando, quien: Usuario): Promise<ResultadoInscripcion> {
    if (!quien.puedeInscribir(c.estudianteId)) throw new NoAutorizado();

    return this.db.transaction(async tx => {
      const seccion = await this.secciones.buscar(c.seccionId, tx);
      if (!seccion) throw new SeccionNoExiste(c.seccionId);
      const historial = await this.historiales.de(c.estudianteId, tx);

      const r = evaluarElegibilidad(historial, seccion);       // regla de dominio
      if (r.tipo !== 'ELEGIBLE') return { estado: 'RECHAZADA', motivo: r.tipo };

      const i = seccion.inscribir(c.estudianteId);             // regla del agregado
      await this.secciones.guardar(seccion, tx);
      await this.eventos.publicar(seccion.extraerEventos(), tx);
      return { estado: i.estado, inscripcionId: i.id };
    });
  }
}`,
};

export const inyeccionDependenciasExample: CodePair = {
  java: `// La clase declara lo que necesita; no crea nada.
@Service
public class InscripcionServicio {
  private final Secciones secciones;
  private final Cobros cobros;
  private final Clock reloj;

  public InscripcionServicio(Secciones secciones, Cobros cobros, Clock reloj) {   // inyección por constructor
    this.secciones = secciones; this.cobros = cobros; this.reloj = reloj;
  }
}

// Composición con Spring: el contenedor elige las implementaciones según el perfil.
@Configuration
class Composicion {
  @Bean Clock reloj() { return Clock.systemUTC(); }
  @Bean @Profile("prod") Cobros cobrosTransbank(PropiedadesPago p) { return new CobrosTransbank(p); }
  @Bean @Profile("local") Cobros cobrosFalsos() { return new CobrosAceptaTodo(); }
}

// Prueba sin contenedor: se arma a mano.
var servicio = new InscripcionServicio(
    new SeccionesEnMemoria(seccionConCupo(1)),
    new CobrosAceptaTodo(),
    Clock.fixed(Instant.parse("2026-03-01T12:00:00Z"), ZoneOffset.UTC));`,
  typescript: `// La clase recibe sus dependencias
export class InscripcionServicio {
  constructor(
    private readonly secciones: Secciones,
    private readonly cobros: Cobros,
    private readonly ahora: () => Date = () => new Date(),
  ) {}
}

// main.ts — composición manual: todo el armado en un lugar
const pool = new Pool({ connectionString: config.URL_BASE });
const servicio = new InscripcionServicio(
  new SeccionesPostgres(pool),
  config.ENTORNO === 'prod' ? new CobrosTransbank(config) : new CobrosAceptaTodo(),
);
app.use('/inscripciones', rutasInscripcion(servicio));

// prueba
const enPrueba = new InscripcionServicio(
  new SeccionesEnMemoria([seccionConCupo(1)]),
  new CobrosAceptaTodo(),
  () => new Date('2026-03-01T12:00:00Z'),
);`,
};

