// Ejemplos de Diseño y arquitectura sobre la plataforma de cursos.
// Java 17 o posterior y TypeScript 5.
import type {CodePair} from './design';

export const entidadesValorExample: CodePair = {
  java: `// Objetos de valor: records inmutables con validación en el constructor.
public record Nota(BigDecimal valor) {
  public Nota {
    if (valor.compareTo(new BigDecimal("1.0")) < 0 || valor.compareTo(new BigDecimal("7.0")) > 0)
      throw new IllegalArgumentException("La nota debe estar entre 1,0 y 7,0");
    valor = valor.setScale(1, RoundingMode.HALF_UP);
  }
  public boolean aprobada() { return valor.compareTo(new BigDecimal("4.0")) >= 0; }
}

public record Dinero(long monto, Currency moneda) {
  public Dinero sumar(Dinero otro) {
    if (!moneda.equals(otro.moneda)) throw new MonedasDistintas(moneda, otro.moneda);
    return new Dinero(monto + otro.monto, moneda);
  }
}

public record Rut(int numero, char dv) {
  public Rut { if (dv != calcularDv(numero)) throw new RutInvalido(numero, dv); }
  public static Rut parse(String texto) { /* acepta "12.345.678-5" y "12345678-5" */ }
}

// Entidad: igualdad por identidad.
public class Estudiante {
  private final EstudianteId id;
  private Correo correo;
  public void cambiarCorreo(Correo nuevo) { this.correo = nuevo; }
  @Override public boolean equals(Object o) { return o instanceof Estudiante e && e.id.equals(id); }
  @Override public int hashCode() { return id.hashCode(); }
}`,
  typescript: `// Objetos de valor: clases inmutables con validación.
export class Nota {
  private constructor(readonly valor: number) {}
  static de(valor: number): Nota {
    if (valor < 1 || valor > 7) throw new RangeError('La nota debe estar entre 1,0 y 7,0');
    return new Nota(Math.round(valor * 10) / 10);
  }
  get aprobada() { return this.valor >= 4; }
  igualA(o: Nota) { return this.valor === o.valor; }
}

export class Dinero {
  private constructor(readonly monto: number, readonly moneda: 'CLP' | 'USD') {}
  static de(monto: number, moneda: 'CLP' | 'USD') { return new Dinero(monto, moneda); }
  sumar(o: Dinero): Dinero {
    if (o.moneda !== this.moneda) throw new MonedasDistintas(this.moneda, o.moneda);
    return new Dinero(this.monto + o.monto, this.moneda);
  }
}

// Entidad: identidad estable.
export class Estudiante {
  constructor(readonly id: EstudianteId, private correo: Correo) {}
  cambiarCorreo(nuevo: Correo) { this.correo = nuevo; }
  mismaQue(o: Estudiante) { return o.id === this.id; }
}`,
};

export const agregadoExample: CodePair = {
  java: `@Entity
public class Seccion {                                   // raíz del agregado
  @Id private SeccionId id;
  @Version private long version;                         // concurrencia optimista
  private int cupo;
  @OneToMany(cascade = ALL, orphanRemoval = true)
  private List<Inscripcion> inscripciones = new ArrayList<>();
  @Embedded private ListaEspera listaEspera;
  @Transient private final List<EventoDominio> eventos = new ArrayList<>();

  public void inscribir(EstudianteId e) {
    if (estaInscrito(e)) throw new YaInscrito(e);
    if (activas() >= cupo) { listaEspera.agregar(e); eventos.add(new PuestoEnEspera(id, e)); return; }
    inscripciones.add(Inscripcion.nueva(e));
    eventos.add(new EstudianteInscrito(id, e));          // otros agregados reaccionan después
  }

  public void retirar(EstudianteId e) {
    inscripcionDe(e).retirar();
    listaEspera.promoverSiguiente().ifPresent(this::inscribir);
  }

  public List<Inscripcion> inscripciones() { return List.copyOf(inscripciones); }   // solo lectura
}

// Servicio de aplicación: un agregado por transacción.
@Transactional
public void inscribir(SeccionId s, EstudianteId e) {
  Seccion seccion = secciones.buscar(s).orElseThrow();
  seccion.inscribir(e);
  secciones.guardar(seccion);                            // falla si otra transacción cambió la versión
}`,
  typescript: `export class Seccion {
  #inscripciones: Inscripcion[];
  #eventos: EventoDominio[] = [];

  constructor(readonly id: SeccionId, private cupo: number, inscripciones: Inscripcion[],
              private readonly listaEspera: ListaEspera, readonly version: number) {
    this.#inscripciones = inscripciones;
  }

  inscribir(e: EstudianteId) {
    if (this.estaInscrito(e)) throw new YaInscrito(e);
    if (this.activas() >= this.cupo) {
      this.listaEspera.agregar(e);
      this.#eventos.push({ tipo: 'PuestoEnEspera', seccionId: this.id, estudianteId: e });
      return;
    }
    this.#inscripciones.push(Inscripcion.nueva(e));
    this.#eventos.push({ tipo: 'EstudianteInscrito', seccionId: this.id, estudianteId: e });
  }

  get inscripciones(): readonly Inscripcion[] { return [...this.#inscripciones]; }
  extraerEventos() { const e = this.#eventos; this.#eventos = []; return e; }
}

// Repositorio: guarda con control de versión
// UPDATE secciones SET …, version = version + 1 WHERE id = $1 AND version = $2  → 0 filas = conflicto`,
};

export const eventosDominioExample: CodePair = {
  java: `// Evento de dominio: un hecho en pasado, con los datos para reaccionar.
public record NotasPublicadas(SeccionId seccion, PeriodoAcademico periodo,
                              Map<EstudianteId, Nota> notasFinales, Instant publicadasEn)
    implements EventoDominio {}

// El agregado registra el evento; la transacción solo cambia la sección.
public void publicarNotas(Instant ahora) {
  if (estado != EstadoSeccion.CERRADA) throw new SeccionNoCerrada(id);
  estado = EstadoSeccion.NOTAS_PUBLICADAS;
  eventos.add(new NotasPublicadas(id, periodo, notasFinales(), ahora));
}

// Reacciones independientes (cada una en su transacción, después del commit).
@TransactionalEventListener
void emitirCertificados(NotasPublicadas e) { … }

// Servicio de dominio: regla que involucra a dos agregados.
public class ElegibilidadInscripcion {
  public Resultado evaluar(HistorialAcademico historial, Seccion seccion) {
    var faltantes = seccion.prerrequisitos().stream().filter(p -> !historial.aprobo(p)).toList();
    if (!faltantes.isEmpty()) return Resultado.faltanPrerrequisitos(faltantes);
    if (historial.topeHorario(seccion.horario())) return Resultado.topeHorario();
    return Resultado.elegible();
  }
}`,
  typescript: `// Evento de dominio
export interface NotasPublicadas {
  tipo: 'NotasPublicadas';
  seccionId: SeccionId;
  periodo: string;
  notasFinales: Record<EstudianteId, number>;
  publicadasEn: string;
}

// En el agregado
publicarNotas(ahora: Date) {
  if (this.estado !== 'CERRADA') throw new SeccionNoCerrada(this.id);
  this.estado = 'NOTAS_PUBLICADAS';
  this.#eventos.push({ tipo: 'NotasPublicadas', seccionId: this.id, periodo: this.periodo,
                       notasFinales: this.notasFinales(), publicadasEn: ahora.toISOString() });
}

// Servicio de dominio: función pura sobre dos agregados
export function evaluarElegibilidad(historial: HistorialAcademico, seccion: Seccion): Resultado {
  const faltantes = seccion.prerrequisitos.filter(p => !historial.aprobo(p));
  if (faltantes.length) return { tipo: 'FALTAN_PRERREQUISITOS', faltantes };
  if (historial.topeHorario(seccion.horario)) return { tipo: 'TOPE_HORARIO' };
  return { tipo: 'ELEGIBLE' };
}`,
};

export const aclExample: CodePair = {
  java: `// Puerto del dominio, en lenguaje propio
public interface RegistroAcademico {
  Optional<Matricula> matriculaVigente(Rut rut, PeriodoAcademico periodo);
}

// ACL: implementación que habla con el ERP
class RegistroAcademicoErp implements RegistroAcademico {
  private final ErpSoapClient erp;              // cliente generado del WSDL
  private final TraductorErp traductor;

  public Optional<Matricula> matriculaVigente(Rut rut, PeriodoAcademico p) {
    ConsultaAlumnoResponse r = erp.consultaAlumno(rut.sinFormato(), p.codigoErp());
    if (r.getCodRetorno() == 404) return Optional.empty();
    return Optional.of(traductor.aMatricula(r.getAlumno()));
  }
}

class TraductorErp {
  Matricula aMatricula(AlumnoErp a) {
    EstadoMatricula estado = switch (a.getSitAcad()) {
      case "V" -> EstadoMatricula.VIGENTE;
      case "S" -> EstadoMatricula.SUSPENDIDA;
      case "A", "R" -> EstadoMatricula.ANULADA;  // "R" (renuncia) también anula
      default -> throw new ValorDesconocidoErp("SIT_ACAD", a.getSitAcad());
    };
    Carrera carrera = carreras.desdeCodigoErp(a.getCodCarr(), a.getAnoIngreso());  // el código depende del año
    return new Matricula(Rut.parse(a.getRut()), carrera, estado);
  }
}`,
  typescript: `// Puerto del dominio
export interface RegistroAcademico {
  matriculaVigente(rut: Rut, periodo: PeriodoAcademico): Promise<Matricula | null>;
}

// ACL
export class RegistroAcademicoErp implements RegistroAcademico {
  constructor(private readonly erp: ErpSoapClient, private readonly carreras: TablaCarrerasErp) {}

  async matriculaVigente(rut: Rut, periodo: PeriodoAcademico) {
    const r = await this.erp.consultaAlumno({ RUT: rut.sinFormato(), PERIODO: periodo.codigoErp });
    if (r.COD_RETORNO === 404) return null;
    return this.traducir(r.ALUMNO);
  }

  private traducir(a: AlumnoErp): Matricula {
    const estados: Record<string, EstadoMatricula> = { V: 'VIGENTE', S: 'SUSPENDIDA', A: 'ANULADA', R: 'ANULADA' };
    const estado = estados[a.SIT_ACAD];
    if (!estado) throw new ValorDesconocidoErp('SIT_ACAD', a.SIT_ACAD);
    return { rut: Rut.parse(a.RUT), carrera: this.carreras.desde(a.COD_CARR, a.ANO_INGRESO), estado };
  }
}`,
};

