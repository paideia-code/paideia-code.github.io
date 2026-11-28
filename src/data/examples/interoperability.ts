import type {CodePair} from './design';

export const messageTranslationExample: CodePair = {
  java: `record CursoExterno(String id, int durationSeconds) {}
record DuracionCurso(String cursoId, int minutos, int segundosRestantes) {}

class Ejemplo {
  static DuracionCurso traducir(CursoExterno origen) {
    if (origen == null || origen.id() == null || origen.id().isBlank()
      || origen.durationSeconds() < 0) {
      throw new IllegalArgumentException("Curso externo inválido");
    }
    int segundos = origen.durationSeconds();
    return new DuracionCurso(origen.id(), segundos / 60, segundos % 60);
  }

  public static void main(String[] args) {
    var resultado = traducir(new CursoExterno("42", 125));
    System.out.println(resultado); // cursoId=42, minutos=2, segundosRestantes=5
  }
}`,
  typescript: `type CursoExterno = Readonly<{id: string; durationSeconds: number}>;
type DuracionCurso = Readonly<{
  cursoId: string;
  minutos: number;
  segundosRestantes: number;
}>;

function traducir(origen: CursoExterno): DuracionCurso {
  const segundos = origen.durationSeconds;
  if (!origen.id.trim() || !Number.isInteger(segundos)
    || segundos < 0 || segundos > 2_147_483_647) {
    throw new Error('Curso externo inválido');
  }
  return {
    cursoId: origen.id,
    minutos: Math.floor(segundos / 60),
    segundosRestantes: segundos % 60,
  };
}

console.log(traducir({id: '42', durationSeconds: 125}));
// {cursoId: '42', minutos: 2, segundosRestantes: 5}`,
};

export const tolerantReaderExample: CodePair = {
  java: `import java.util.Map;

record Confirmacion(String matriculaId) {}

class Ejemplo {
  static Confirmacion leer(Map<String, Object> datos) {
    if (datos == null
      || !"InscripcionConfirmada".equals(datos.get("tipo"))) {
      throw new IllegalArgumentException("Tipo de evento no admitido");
    }
    Object id = datos.get("matriculaId");
    if (!(id instanceof String texto) || texto.isBlank()) {
      throw new IllegalArgumentException("Falta una matrícula válida");
    }
    return new Confirmacion(texto);
  }

  public static void main(String[] args) {
    System.out.println(leer(Map.of(
      "tipo", "InscripcionConfirmada",
      "matriculaId", "m-81",
      "idiomaPreferido", "es"
    ))); // Confirmacion[matriculaId=m-81]
  }
}`,
  typescript: `type Confirmacion = Readonly<{matriculaId: string}>;

function leer(datos: unknown): Confirmacion {
  if (typeof datos !== 'object' || datos === null || Array.isArray(datos)
    || !('tipo' in datos) || datos.tipo !== 'InscripcionConfirmada') {
    throw new Error('Tipo de evento no admitido');
  }
  if (!('matriculaId' in datos) || typeof datos.matriculaId !== 'string'
    || !datos.matriculaId.trim()) {
    throw new Error('Falta una matrícula válida');
  }
  return {matriculaId: datos.matriculaId};
}

console.log(leer({
  tipo: 'InscripcionConfirmada',
  matriculaId: 'm-81',
  idiomaPreferido: 'es',
})); // {matriculaId: 'm-81'}`,
};
