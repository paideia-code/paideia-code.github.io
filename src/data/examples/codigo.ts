// Ejemplos de técnicas de diseño del código sobre la plataforma de cursos.
// Java 17 o posterior y TypeScript 5.
import type {CodePair} from './design';

export const nullObjectExample: CodePair = {
  java: `interface Recomendador {
  List<Curso> para(Curso curso);
}

final class SinRecomendaciones implements Recomendador {
  static final SinRecomendaciones INSTANCIA = new SinRecomendaciones();
  private SinRecomendaciones() {}

  public List<Curso> para(Curso curso) { return List.of(); }
}

final class CatalogoRecomendadores {
  private final Map<String, Recomendador> porCurso;

  CatalogoRecomendadores(Map<String, Recomendador> porCurso) {
    this.porCurso = Map.copyOf(porCurso);
  }

  Recomendador de(Curso curso) {
    return porCurso.getOrDefault(curso.id(), SinRecomendaciones.INSTANCIA);
  }
}

// El cliente no comprueba null:
List<Curso> sugeridos = catalogo.de(curso).para(curso);`,
  typescript: `interface Recomendador {
  para(curso: Curso): Promise<Curso[]>;
}

const sinRecomendaciones: Recomendador = {
  para: async () => [],
};

function recomendadorDe(curso: Curso): Recomendador {
  return recomendadores.get(curso.id) ?? sinRecomendaciones;
}

// Si el proveedor falla, degradar a vacío es otra decisión,
// y se registra para no confundirla con «no configurado».
async function sugeridos(curso: Curso): Promise<Curso[]> {
  try {
    return await recomendadorDe(curso).para(curso);
  } catch (error) {
    log.warn('recomendaciones.degradadas', { curso: curso.id, error });
    return [];
  }
}`,
};

export const specificationRuleExample: CodePair = {
  java: `@FunctionalInterface
interface Especificacion<T> {
  boolean cumple(T candidato);

  default Especificacion<T> y(Especificacion<T> otra) {
    return c -> cumple(c) && otra.cumple(c);
  }
  default Especificacion<T> o(Especificacion<T> otra) {
    return c -> cumple(c) || otra.cumple(c);
  }
  default Especificacion<T> no() {
    return c -> !cumple(c);
  }
}

final class ReglasCurso {
  static Especificacion<Curso> tieneLecciones(int minimo) {
    return c -> c.lecciones().size() >= minimo;
  }
  static final Especificacion<Curso> TIENE_DESCRIPCION =
      c -> !c.descripcion().isBlank();
  static final Especificacion<Curso> ES_GRATUITO = c -> c.precio().esCero();
  static final Especificacion<Curso> PRECIO_VALIDO =
      c -> c.precio().centavos() >= 1000;

  static final Especificacion<Curso> PUEDE_PUBLICARSE =
      tieneLecciones(2)
          .y(TIENE_DESCRIPCION)
          .y(PRECIO_VALIDO.o(ES_GRATUITO));
}

// Validar en el panel y en el importador:
if (!ReglasCurso.PUEDE_PUBLICARSE.cumple(curso)) throw new CursoIncompleto();

// Filtrar una lista con la misma regla:
List<Curso> listos = borradores.stream()
    .filter(ReglasCurso.PUEDE_PUBLICARSE::cumple).toList();`,
  typescript: `type Especificacion<T> = (candidato: T) => boolean;

const y = <T>(...specs: Especificacion<T>[]): Especificacion<T> =>
  c => specs.every(s => s(c));
const o = <T>(...specs: Especificacion<T>[]): Especificacion<T> =>
  c => specs.some(s => s(c));
const no = <T>(s: Especificacion<T>): Especificacion<T> => c => !s(c);

const tieneLecciones = (minimo: number): Especificacion<Curso> =>
  c => c.lecciones.length >= minimo;
const tieneDescripcion: Especificacion<Curso> = c => c.descripcion.trim() !== '';
const esGratuito: Especificacion<Curso> = c => c.precio.centavos === 0;
const precioValido: Especificacion<Curso> = c => c.precio.centavos >= 1000;

export const puedePublicarse = y(
  tieneLecciones(2),
  tieneDescripcion,
  o(precioValido, esGratuito),
);

// La misma regla para validar y para filtrar:
if (!puedePublicarse(curso)) throw new CursoIncompleto();
const listos = borradores.filter(puedePublicarse);
const incompletos = borradores.filter(no(puedePublicarse));`,
};

export const codeSmellsExample: CodePair = {
  java: `// Antes: siete primitivos que siempre viajan juntos.
void inscribir(String estudianteId, String cursoId, String moneda,
               long montoCentavos, String codigoCupon,
               boolean esEmpresa, String empresaId) {
  if (montoCentavos < 0) throw new IllegalArgumentException();
  if (esEmpresa && empresaId == null) throw new IllegalArgumentException();
  // ...
}

// Después: los conceptos tienen nombre y validan sus propias reglas.
record Dinero(long centavos, Currency moneda) {
  Dinero {
    if (centavos < 0) throw new IllegalArgumentException("Monto negativo");
  }
}

sealed interface Pagador permits Particular, Empresa {}
record Particular() implements Pagador {}
record Empresa(EmpresaId id) implements Pagador {}

record SolicitudInscripcion(
    EstudianteId estudiante, CursoId curso, Dinero precio,
    Optional<Cupon> cupon, Pagador pagador) {}

void inscribir(SolicitudInscripcion solicitud) { /* ... */ }`,
  typescript: `// Antes: el orden de los argumentos es fácil de confundir.
function inscribir(
  estudianteId: string, cursoId: string, moneda: string,
  montoCentavos: number, codigoCupon: string | null,
  esEmpresa: boolean, empresaId: string | null,
) { /* ... */ }

// Después: tipos con nombre y estados imposibles eliminados.
type EstudianteId = string & { readonly marca: 'EstudianteId' };
type CursoId = string & { readonly marca: 'CursoId' };

type Dinero = Readonly<{ centavos: number; moneda: 'CLP' | 'USD' }>;

type Pagador =
  | { tipo: 'particular' }
  | { tipo: 'empresa'; empresaId: string };   // ya no existe «empresa sin id»

type SolicitudInscripcion = Readonly<{
  estudiante: EstudianteId;
  curso: CursoId;
  precio: Dinero;
  cupon?: string;
  pagador: Pagador;
}>;

function inscribir(solicitud: SolicitudInscripcion) { /* ... */ }`,
};

export const refactoringExample: CodePair = {
  java: `// Antes: la regla está copiada en tres lugares.
class PanelProfesor {
  void publicar(Curso c, Usuario u) {
    permisos.exigir(u, PUBLICAR, c);
    if (c.lecciones().size() < 2) throw new CursoIncompleto();
    c.publicar();
  }
}
class Importador {
  void importar(Curso c) {
    if (c.lecciones().size() >= 2) c.publicar();
  }
}

// Paso 1 (refactorización): extraer la regla sin cambiar su valor.
final class PoliticaPublicacion {
  boolean puedePublicarse(Curso c) { return c.lecciones().size() >= 2; }
}

class PanelProfesor {
  void publicar(Curso c, Usuario u) {
    permisos.exigir(u, PUBLICAR, c);          // se conserva el orden
    if (!politica.puedePublicarse(c)) throw new CursoIncompleto();
    c.publicar();
  }
}

// Paso 2 (cambio funcional, en otro commit): la regla nueva.
boolean puedePublicarse(Curso c) {
  int minimo = c.certificado() ? 3 : 2;
  return c.lecciones().size() >= minimo;
}`,
  typescript: `// Antes
function publicarDesdePanel(c: Curso, u: Usuario) {
  exigirPermiso(u, 'publicar', c);
  if (c.lecciones.length < 2) throw new CursoIncompleto();
  c.publicar();
}
function importar(c: Curso) {
  if (c.lecciones.length >= 2) c.publicar();
}

// Paso 1 (refactorización): extraer sin cambiar el comportamiento.
export const puedePublicarse = (c: Curso) => c.lecciones.length >= 2;

function publicarDesdePanel(c: Curso, u: Usuario) {
  exigirPermiso(u, 'publicar', c);            // se conserva el orden
  if (!puedePublicarse(c)) throw new CursoIncompleto();
  c.publicar();
}
function importar(c: Curso) {
  if (puedePublicarse(c)) c.publicar();
}

// Paso 2 (cambio funcional, en otro commit): se reemplaza la definición.
export const puedePublicarse = (c: Curso) =>
  c.lecciones.length >= (c.certificado ? 3 : 2);`,
};

export const demeterExample: CodePair = {
  java: `// Antes: el servicio conoce cuatro clases y cómo se conectan.
class ServicioCertificados {
  Pdf emitir(Inscripcion inscripcion) {
    String idioma = inscripcion.getEstudiante().getCuenta()
        .getPreferencias().getIdioma();
    String nombre = inscripcion.getEstudiante().getPerfil().getNombreCompleto();
    return plantillas.para(idioma).generar(nombre, inscripcion.getCurso().getTitulo());
  }
}

// Opción 1: pedir al colaborador directo.
class Inscripcion {
  Locale idiomaDelEstudiante() { return estudiante.idiomaPreferido(); }
  String nombreParaCertificado() { return estudiante.nombreCompleto(); }
  String tituloDelCurso() { return curso.titulo(); }
}

// Opción 2: recibir exactamente lo que se necesita.
record DatosCertificado(String nombre, String curso, Locale idioma) {}

class ServicioCertificados {
  Pdf emitir(DatosCertificado datos) {
    return plantillas.para(datos.idioma()).generar(datos.nombre(), datos.curso());
  }
}`,
  typescript: `// Antes
function emitir(inscripcion: Inscripcion): Pdf {
  const idioma = inscripcion.estudiante.cuenta.preferencias.idioma;
  const nombre = inscripcion.estudiante.perfil.nombreCompleto;
  return plantillas.para(idioma).generar(nombre, inscripcion.curso.titulo);
}

// Después: el servicio declara lo que necesita y nada más.
type DatosCertificado = Readonly<{ nombre: string; curso: string; idioma: string }>;

function emitir(datos: DatosCertificado): Pdf {
  return plantillas.para(datos.idioma).generar(datos.nombre, datos.curso);
}

// Quien conoce la inscripción arma los datos una sola vez.
const datosDe = (i: Inscripcion): DatosCertificado => ({
  nombre: i.nombreParaCertificado(),
  curso: i.tituloDelCurso(),
  idioma: i.idiomaDelEstudiante(),
});`,
};

