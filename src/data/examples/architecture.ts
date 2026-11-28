import type {CodePair} from './design';

export const capacityValueExample: CodePair = {
  java: `record Capacidad(int cantidad) {
  Capacidad {
    if (cantidad < 0 || cantidad > 1_000_000) {
      throw new IllegalArgumentException("Capacidad fuera de rango");
    }
  }
}

class Ejemplo {
  public static void main(String[] args) {
    var primera = new Capacidad(20);
    var segunda = new Capacidad(20);
    System.out.println(primera.equals(segunda)); // true
    // new Capacidad(-1) rechaza un estado inválido.
  }
}`,
  typescript: `class Capacidad {
  private constructor(readonly cantidad: number) {
    Object.freeze(this);
  }

  static crear(cantidad: number): Capacidad {
    if (!Number.isSafeInteger(cantidad)
      || cantidad < 0 || cantidad > 1_000_000) {
      throw new Error('Capacidad fuera de rango');
    }
    return new Capacidad(cantidad);
  }

  igualA(otra: Capacidad): boolean {
    return this.cantidad === otra.cantidad;
  }
}

const primera = Capacidad.crear(20);
const segunda = Capacidad.crear(20);
console.log(primera.igualA(segunda)); // true
// Capacidad.crear(-1) rechaza un estado inválido.`,
};

export const specificationExample: CodePair = {
  java: `record ResumenCurso(int lecciones, boolean publicado) {}

@FunctionalInterface
interface Especificacion<T> {
  boolean cumple(T candidato);

  default Especificacion<T> y(Especificacion<T> otra) {
    return candidato -> cumple(candidato) && otra.cumple(candidato);
  }
}

class Ejemplo {
  public static void main(String[] args) {
    Especificacion<ResumenCurso> minimoLecciones = c -> c.lecciones() >= 2;
    Especificacion<ResumenCurso> esBorrador = c -> !c.publicado();
    var listoParaRevision = minimoLecciones.y(esBorrador);

    System.out.println(listoParaRevision.cumple(new ResumenCurso(2, false)));
    // true: selecciona un borrador; no lo publica.
  }
}`,
  typescript: `type ResumenCurso = Readonly<{
  lecciones: number;
  publicado: boolean;
}>;

type Especificacion<T> = (candidato: T) => boolean;

function y<T>(
  primera: Especificacion<T>,
  segunda: Especificacion<T>,
): Especificacion<T> {
  return candidato => primera(candidato) && segunda(candidato);
}

const minimoLecciones: Especificacion<ResumenCurso> = c => c.lecciones >= 2;
const esBorrador: Especificacion<ResumenCurso> = c => !c.publicado;
const listoParaRevision = y(minimoLecciones, esBorrador);

console.log(listoParaRevision({lecciones: 2, publicado: false}));
// true: selecciona un borrador; no lo publica.`,
};

export const parameterizedQueryExample: CodePair = {
  java: `import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

record Ficha(int id, String titulo) {}

class Catalogo {
  static List<Ficha> buscar(Connection conexion, String titulo)
    throws SQLException {
    String sql = "SELECT id, titulo FROM cursos "
      + "WHERE publicado = TRUE AND titulo = ? "
      + "ORDER BY id LIMIT 20";

    try (var consulta = conexion.prepareStatement(sql)) {
      consulta.setString(1, titulo);
      try (var filas = consulta.executeQuery()) {
        var fichas = new ArrayList<Ficha>();
        while (filas.next()) {
          fichas.add(new Ficha(filas.getInt("id"), filas.getString("titulo")));
        }
        return List.copyOf(fichas);
      }
    }
  }
}`,
  typescript: `import type {Pool} from 'pg';

type Ficha = {
  id: number;
  titulo: string;
};

async function buscar(pool: Pool, titulo: string): Promise<Ficha[]> {
  const sql = 'SELECT id, titulo FROM cursos '
    + 'WHERE publicado = TRUE AND titulo = $1 '
    + 'ORDER BY id LIMIT 20';

  const resultado = await pool.query<Ficha>(sql, [titulo]);
  return resultado.rows;
}`,
};

export const externalConfigurationExample: CodePair = {
  java: `import java.util.Map;

record Configuracion(String directorio, int timeoutMs) {
  static Configuracion cargar(Map<String, String> entorno) {
    String directorio = entorno.get("CERTIFICADOS_DIR");
    String texto = entorno.get("ALMACEN_TIMEOUT_MS");
    if (directorio == null || directorio.isBlank()) {
      throw new IllegalArgumentException("Falta CERTIFICADOS_DIR");
    }
    if (texto == null || !texto.matches("[0-9]{1,5}")) {
      throw new IllegalArgumentException("ALMACEN_TIMEOUT_MS inválido");
    }
    int timeoutMs = Integer.parseInt(texto);
    if (timeoutMs < 100 || timeoutMs > 30_000) {
      throw new IllegalArgumentException("Timeout fuera de rango");
    }
    return new Configuracion(directorio, timeoutMs);
  }
}`,
  typescript: `type Configuracion = Readonly<{
  directorio: string;
  timeoutMs: number;
}>;

function cargar(
  entorno: Record<string, string | undefined>,
): Configuracion {
  const directorio = entorno.CERTIFICADOS_DIR;
  const texto = entorno.ALMACEN_TIMEOUT_MS;
  if (directorio === undefined || directorio.trim() === '') {
    throw new Error('Falta CERTIFICADOS_DIR');
  }
  if (texto === undefined || !/^[0-9]{1,5}$/.test(texto)) {
    throw new Error('ALMACEN_TIMEOUT_MS inválido');
  }
  const timeoutMs = Number(texto);
  if (timeoutMs < 100 || timeoutMs > 30_000) {
    throw new Error('Timeout fuera de rango');
  }
  return Object.freeze({directorio, timeoutMs});
}`,
};
