// Ejemplos de Diseño y arquitectura sobre la plataforma de cursos.
// Java 17 o posterior y TypeScript 5.
import type {CodePair} from './design';

export const packageCohesionExample: CodePair = {
  java: `// Antes: un módulo que todos usan y que cambia por cualquier motivo.
// comun/
//   ValidadorRut.java          (cambia casi nunca)
//   ClientePagos.java          (cambia cuando cambia el proveedor)
//   PlantillasCorreo.java      (cambia cuando marketing lo pide)
//   Fechas.java                (cambia casi nunca)

// Después: cada módulo agrupa lo que cambia y se usa junto.
// identidad-chile/            ← REP: se publica y versiona por separado
//   ValidadorRut.java
// pagos-cliente/              ← CCP: cambia con el proveedor de pagos
//   ClientePagos.java
//   MapeoErroresPagos.java
// notificaciones/             ← CCP: cambia con los mensajes
//   PlantillasCorreo.java

// build.gradle del módulo de reportes: ya no depende de pagos.
dependencies {
  implementation project(':identidad-chile')
}`,
  typescript: `// package.json de cada paquete del monorepo (workspaces)

// packages/identidad-chile/package.json
{
  "name": "@cursos/identidad-chile",
  "version": "1.4.0",
  "exports": { ".": "./dist/index.js" }
}

// packages/pagos-cliente/package.json
{
  "name": "@cursos/pagos-cliente",
  "version": "3.2.1",
  "dependencies": { "@cursos/identidad-chile": "^1.4.0" }
}

// apps/reportes/package.json: solo depende de lo que usa (CRP).
{
  "name": "@cursos/reportes",
  "dependencies": { "@cursos/identidad-chile": "^1.4.0" }
}`,
};

export const packageCouplingExample: CodePair = {
  java: `// notificaciones define lo que necesita, sin conocer inscripciones.
package cursos.notificaciones;

public interface DatosCurso {
  String tituloCurso(String inscripcionId);
}

public final class ServicioRecibos {
  private final DatosCurso datos;
  public ServicioRecibos(DatosCurso datos) { this.datos = datos; }

  public Correo recibo(String inscripcionId) {
    return Correo.de("Te inscribiste en " + datos.tituloCurso(inscripcionId));
  }
}

// inscripciones implementa la interfaz: la flecha ahora apunta hacia notificaciones.
package cursos.inscripciones;

final class DatosCursoDesdeInscripciones implements DatosCurso {
  public String tituloCurso(String id) { return repo.porId(id).curso().titulo(); }
}

// Test de arquitectura con ArchUnit: falla si aparece un ciclo.
@AnalyzeClasses(packages = "cursos")
class ReglasDeArquitecturaTest {
  @ArchTest
  static final ArchRule sinCiclos =
      slices().matching("cursos.(*)..").should().beFreeOfCycles();
}`,
  typescript: `// packages/notificaciones/src/index.ts
export interface DatosCurso {
  tituloCurso(inscripcionId: string): Promise<string>;
}

export function crearServicioRecibos(datos: DatosCurso) {
  return {
    async recibo(inscripcionId: string) {
      return { asunto: 'Te inscribiste en ' + (await datos.tituloCurso(inscripcionId)) };
    },
  };
}

// packages/inscripciones/src/recibos.ts
import type { DatosCurso } from '@cursos/notificaciones';
export const datosCurso: DatosCurso = {
  tituloCurso: async id => (await repo.porId(id)).curso.titulo,
};

// .dependency-cruiser.cjs: la CI falla si aparece un ciclo.
module.exports = {
  forbidden: [
    { name: 'sin-ciclos', severity: 'error', from: {}, to: { circular: true } },
  ],
};`,
};

export const packageMetricsExample: CodePair = {
  java: `record Paquete(String nombre, Set<String> dependencias, int abstractos, int total) {}

record Metricas(double inestabilidad, double abstraccion, double distancia) {}

static Map<String, Metricas> calcular(Collection<Paquete> paquetes) {
  Map<String, Long> entrantes = paquetes.stream()
      .flatMap(p -> p.dependencias().stream())
      .collect(Collectors.groupingBy(d -> d, Collectors.counting()));

  return paquetes.stream().collect(Collectors.toMap(Paquete::nombre, p -> {
    double ca = entrantes.getOrDefault(p.nombre(), 0L);
    double ce = p.dependencias().size();
    double i = (ca + ce) == 0 ? 0 : ce / (ca + ce);
    double a = p.total() == 0 ? 0 : (double) p.abstractos() / p.total();
    return new Metricas(i, a, Math.abs(a + i - 1));
  }));
}

// Señalar paquetes que conviene revisar.
calcular(paquetes).entrySet().stream()
    .filter(e -> e.getValue().distancia() > 0.7)
    .forEach(e -> System.out.println("Revisar " + e.getKey()));`,
  typescript: `type Paquete = { nombre: string; dependencias: string[]; abstractos: number; total: number };

function calcular(paquetes: Paquete[]) {
  const entrantes = new Map<string, number>();
  for (const p of paquetes) {
    for (const d of p.dependencias) entrantes.set(d, (entrantes.get(d) ?? 0) + 1);
  }

  return paquetes.map(p => {
    const ca = entrantes.get(p.nombre) ?? 0;
    const ce = p.dependencias.length;
    const i = ca + ce === 0 ? 0 : ce / (ca + ce);
    const a = p.total === 0 ? 0 : p.abstractos / p.total;
    return { nombre: p.nombre, i, a, d: Math.abs(a + i - 1) };
  });
}

const revisar = calcular(paquetes).filter(m => m.d > 0.7);`,
};

export const verticalSlicingExample: CodePair = {
  java: `// inscripciones/congelar/  ← todo lo de esta funcionalidad, junto
package plataforma.inscripciones.congelar;

record CongelarInscripcionRequest(String motivo, LocalDate hasta, String certificadoId) {}

@RestController
class CongelarInscripcionEndpoint {                         // package-private: no visible fuera
  private final CongelarInscripcion caso;
  @PostMapping("/inscripciones/{id}/congelamiento")
  ResponseEntity<?> congelar(@PathVariable String id, @Valid @RequestBody CongelarInscripcionRequest r) {
    caso.ejecutar(new InscripcionId(id), r.motivo(), r.hasta(), r.certificadoId());
    return ResponseEntity.noContent().build();
  }
}

@Service
class CongelarInscripcion {
  @Transactional
  void ejecutar(InscripcionId id, String motivo, LocalDate hasta, String certificado) {
    Seccion s = secciones.porInscripcion(id).orElseThrow();
    s.congelar(id, new Licencia(motivo, hasta, certificado));   // regla en el agregado compartido del módulo
    secciones.guardar(s);
  }
}`,
  typescript: `// src/modulos/inscripciones/congelar/
//   congelar.endpoint.ts · congelar.caso.ts · congelar.schema.ts · congelar.test.ts

// congelar.schema.ts
export const CongelarRequest = z.object({
  motivo: z.string().min(1).max(200),
  hasta: z.coerce.date(),
  certificadoId: z.string(),
}).strict();

// congelar.caso.ts
export const congelarInscripcion = (secciones: Secciones) => async (id: InscripcionId, datos: z.infer<typeof CongelarRequest>) => {
  const s = await secciones.porInscripcion(id);
  if (!s) throw new InscripcionNoExiste(id);
  s.congelar(id, datos);
  await secciones.guardar(s);
};

// congelar.endpoint.ts
export const rutaCongelar = (caso: ReturnType<typeof congelarInscripcion>) =>
  router.post('/inscripciones/:id/congelamiento', async (req, res) => {
    await caso(req.params.id, CongelarRequest.parse(req.body));
    res.sendStatus(204);
  });

// src/modulos/inscripciones/index.ts — lo único que ven otros módulos
export { consultaInscripciones } from './consultas';`,
};

