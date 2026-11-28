// Ejemplos de Diseño y arquitectura sobre la plataforma de cursos.
// Java 17 o posterior y TypeScript 5.
import type {CodePair} from './design';

export const microkernelExample: CodePair = {
  java: `// Núcleo: define el punto de extensión.
public interface MedioDePago {
  String id();                                   // "webpay", "transferencia"
  boolean disponiblePara(Institucion i);
  ResultadoPago cobrar(Cobro cobro);
}

// Núcleo: descubre plugins con ServiceLoader, sin conocerlos.
public final class RegistroMediosDePago {
  private final Map<String, MedioDePago> medios = new HashMap<>();

  public RegistroMediosDePago() {
    ServiceLoader.load(MedioDePago.class).forEach(m -> medios.put(m.id(), m));
  }

  public List<MedioDePago> disponiblesPara(Institucion i) {
    return medios.values().stream().filter(m -> m.disponiblePara(i)).toList();
  }
}

// Plugin (en otro JAR), registrado en
// META-INF/services/cursos.pagos.MedioDePago
public final class PagoWebpay implements MedioDePago {
  public String id() { return "webpay"; }
  public boolean disponiblePara(Institucion i) { return i.pais().equals("CL"); }
  public ResultadoPago cobrar(Cobro c) { /* llamar a Transbank */ return null; }
}`,
  typescript: `// Núcleo: contrato y registro.
export interface MedioDePago {
  id: string;
  disponiblePara(i: Institucion): boolean;
  cobrar(c: Cobro): Promise<ResultadoPago>;
}

export interface Plugin {
  nombre: string;
  version: string;
  registrar(api: { mediosDePago: Map<string, MedioDePago> }): void;
}

export async function cargarPlugins(nombres: string[]) {
  const mediosDePago = new Map<string, MedioDePago>();
  for (const nombre of nombres) {
    const { default: plugin } = (await import(nombre)) as { default: Plugin };
    plugin.registrar({ mediosDePago });
  }
  return { mediosDePago };
}

// Plugin publicado como paquete @cursos/plugin-webpay
const plugin: Plugin = {
  nombre: 'webpay',
  version: '1.2.0',
  registrar({ mediosDePago }) {
    mediosDePago.set('webpay', {
      id: 'webpay',
      disponiblePara: i => i.pais === 'CL',
      cobrar: async c => ({ ok: true }),
    });
  },
};
export default plugin;

// Configuración de cada institución: qué plugins activa.
await cargarPlugins(['@cursos/plugin-webpay', '@cursos/plugin-notas-uchile']);`,
};

export const serverlessExample: CodePair = {
  java: `// AWS Lambda con Java: se dispara con mensajes de una cola SQS.
public class GenerarCertificado implements RequestHandler<SQSEvent, Void> {
  // Se inicializa fuera del handler para reutilizarse entre invocaciones.
  private static final S3Client s3 = S3Client.create();
  private static final SqsClient sqs = SqsClient.create();
  private static final GeneradorPdf pdf = new GeneradorPdf();

  @Override
  public Void handleRequest(SQSEvent evento, Context ctx) {
    for (SQSEvent.SQSMessage msg : evento.getRecords()) {
      CursoAprobado e = Json.leer(msg.getBody(), CursoAprobado.class);
      String clave = "certificados/" + e.inscripcionId() + ".pdf";

      // Idempotente: el mensaje puede llegar más de una vez.
      if (existe(clave)) continue;

      byte[] archivo = pdf.generar(e.estudiante(), e.curso(), e.fecha());
      s3.putObject(b -> b.bucket(BUCKET).key(clave), RequestBody.fromBytes(archivo));
      sqs.sendMessage(b -> b.queueUrl(COLA_CORREOS)
          .messageBody(Json.escribir(new EnviarCertificado(e.estudianteId(), clave))));
    }
    return null;
  }
}`,
  typescript: `// AWS Lambda con TypeScript (Node.js)
import type { SQSHandler } from 'aws-lambda';
import { S3Client, PutObjectCommand, HeadObjectCommand } from '@aws-sdk/client-s3';
import { SQSClient, SendMessageCommand } from '@aws-sdk/client-sqs';

const s3 = new S3Client({});     // fuera del handler: se reutiliza
const sqs = new SQSClient({});

export const handler: SQSHandler = async evento => {
  for (const msg of evento.Records) {
    const e = JSON.parse(msg.body) as CursoAprobado;
    const clave = \`certificados/\${e.inscripcionId}.pdf\`;

    if (await existe(clave)) continue;            // idempotente

    const pdf = await generarPdf(e.estudiante, e.curso, e.fecha);
    await s3.send(new PutObjectCommand({ Bucket: BUCKET, Key: clave, Body: pdf }));
    await sqs.send(new SendMessageCommand({
      QueueUrl: COLA_CORREOS,
      MessageBody: JSON.stringify({ estudianteId: e.estudianteId, clave }),
    }));
  }
};`,
};

export const gatewayExample: CodePair = {
  java: `@RestController
@RequestMapping("/movil/mis-cursos")
class MisCursosBff {
  private final CatalogoCliente catalogo;
  private final InscripcionesCliente inscripciones;
  private final ProgresoCliente progreso;

  @GetMapping
  Mono<List<TarjetaCurso>> misCursos(@AuthenticationPrincipal Jwt token) {
    String estudianteId = token.getSubject();

    return inscripciones.activasDe(estudianteId)                 // 1 llamada
        .flatMapMany(Flux::fromIterable)
        .flatMap(insc -> Mono.zip(                                // en paralelo
            catalogo.resumen(insc.cursoId()),
            progreso.de(estudianteId, insc.cursoId())
                .timeout(Duration.ofMillis(300))
                .onErrorReturn(Progreso.desconocido())))          // degradación
        .map(t -> new TarjetaCurso(t.getT1().titulo(), t.getT1().miniatura(),
                                   t.getT2().porcentaje()))
        .collectList();
  }
}

// Respuesta compacta, pensada para la pantalla del móvil:
record TarjetaCurso(String titulo, String miniatura, Integer porcentaje) {}`,
  typescript: `// BFF móvil con Fastify
app.get('/movil/mis-cursos', { preHandler: autenticar }, async (req) => {
  const estudianteId = req.user.sub;
  const activas = await inscripciones.activasDe(estudianteId);

  return Promise.all(activas.map(async insc => {
    const [curso, avance] = await Promise.all([
      catalogo.resumen(insc.cursoId),
      progreso.de(estudianteId, insc.cursoId, { timeoutMs: 300 })
        .catch(() => null),                       // degradación controlada
    ]);
    // Solo lo que la pantalla necesita.
    return { titulo: curso.titulo, miniatura: curso.miniatura, porcentaje: avance?.porcentaje ?? null };
  }));
});

// El API Gateway (configuración, no código) enruta y protege:
// routes:
//   - path: /movil/**      -> bff-movil
//   - path: /web/**        -> bff-web
// plugins: [jwt, rate-limiting: 100 req/min por usuario, cors]`,
};

export const monolitoModularExample: CodePair = {
  java: `// Spring Modulith: cada paquete de primer nivel es un módulo.
// plataforma.inscripciones, plataforma.contenidos, plataforma.pagos
// Solo el paquete raíz de cada módulo (y los marcados con @NamedInterface) es público.

package plataforma.pagos;                        // API pública del módulo
public interface Cobros {
  ResultadoCobro cobrar(CobroSolicitado c);
}

package plataforma.pagos.interno;                // implementación oculta
class CobrosConProveedor implements Cobros { … }

// Eventos entre módulos, en proceso, con publicación confiable.
package plataforma.inscripciones;
public record EstudianteInscrito(SeccionId seccion, EstudianteId estudiante) {}

@ApplicationModuleListener                        // asíncrono, transaccional, con registro de publicación
void alInscribir(EstudianteInscrito e) { … }      // en el módulo de contenidos

// Prueba que falla si un módulo usa el interior de otro o hay ciclos.
@Test
void estructuraModular() {
  ApplicationModules.of(PlataformaApplication.class).verify();
}`,
  typescript: `// Estructura: src/modulos/<modulo>/{index.ts (API pública), interno/**}
// src/modulos/pagos/index.ts
export type { Cobros, ResultadoCobro } from './interno/tipos';
export { crearCobros } from './interno/cobros';

// eslint.config.js — prohibir importar el interior de otro módulo
export default [{
  plugins: { boundaries },
  settings: { 'boundaries/elements': [{ type: 'modulo', pattern: 'src/modulos/*', capture: ['nombre'] }] },
  rules: {
    'boundaries/entry-point': ['error', {
      default: 'disallow',
      rules: [{ target: ['modulo'], allow: 'index.ts' }],   // solo la API pública
    }],
  },
}];

// Eventos en proceso entre módulos
bus.publicar({ tipo: 'EstudianteInscrito', seccionId, estudianteId });
bus.suscribir('EstudianteInscrito', contenidos.prepararAula);`,
};

export const eventDrivenExample: CodePair = {
  java: `// Inscripciones publica el hecho, sin conocer a los consumidores.
@Transactional
public void inscribir(SeccionId s, EstudianteId e) {
  Seccion seccion = secciones.buscar(s).orElseThrow();
  seccion.inscribir(e);
  secciones.guardar(seccion);
  outbox.publicar("inscripciones.estudiante-inscrito.v1",
      new EstudianteInscrito(UUID.randomUUID(), s, e, seccion.cursoId(), Instant.now()));
}

// Cada consumidor en su servicio, con su cola, a su ritmo.
@KafkaListener(topics = "inscripciones.estudiante-inscrito.v1", groupId = "contenidos")
void prepararAula(EstudianteInscrito ev) { … }

@KafkaListener(topics = "inscripciones.estudiante-inscrito.v1", groupId = "becas")      // nuevo
void evaluarBeca(EstudianteInscrito ev) { … }`,
  typescript: `// Productor (con outbox en la misma transacción)
await db.transaction(async tx => {
  await secciones.guardar(tx, seccion);
  await outbox.publicar(tx, 'inscripciones.estudiante-inscrito.v1', {
    eventoId: crypto.randomUUID(), seccionId, estudianteId, cursoId: seccion.cursoId, ocurrioEn: new Date().toISOString(),
  });
});

// Consumidores independientes
const contenidos = kafka.consumer({ groupId: 'contenidos' });
await contenidos.subscribe({ topic: 'inscripciones.estudiante-inscrito.v1' });
await contenidos.run({ eachMessage: async ({ message }) => prepararAula(JSON.parse(message.value!.toString())) });

const becas = kafka.consumer({ groupId: 'becas' });               // nuevo, sin tocar el productor
await becas.subscribe({ topic: 'inscripciones.estudiante-inscrito.v1' });
await becas.run({ eachMessage: async ({ message }) => evaluarBeca(JSON.parse(message.value!.toString())) });`,
};

export const coreografiaExample: CodePair = {
  java: `// Temporal: el flujo se escribe como código; el motor lo hace durable (sobrevive a reinicios).
@WorkflowInterface
public interface ProcesoInscripcion {
  @WorkflowMethod ResultadoInscripcion ejecutar(SolicitudInscripcion s);
}

public class ProcesoInscripcionImpl implements ProcesoInscripcion {
  private final Actividades act = Workflow.newActivityStub(Actividades.class,
      ActivityOptions.newBuilder().setStartToCloseTimeout(Duration.ofSeconds(10)).build());

  public ResultadoInscripcion ejecutar(SolicitudInscripcion s) {
    Reserva r = act.reservarCupo(s.seccion(), s.estudiante());
    try {
      act.cobrar(s.estudiante(), s.monto(), s.claveIdempotencia());
    } catch (ActivityFailure pagoFallido) {
      act.liberarCupo(r);                                  // compensación
      return ResultadoInscripcion.rechazada("Pago no aceptado");
    }
    act.confirmar(r);
    act.prepararAula(s.seccion(), s.estudiante());
    act.notificar(s.estudiante(), "inscripcion-confirmada");
    return ResultadoInscripcion.confirmada(r.id());
  }
}

// «¿En qué paso está la inscripción de Ana?» → la consola de Temporal muestra el historial del flujo.`,
  typescript: `// Temporal (SDK de TypeScript)
import { proxyActivities, ApplicationFailure } from '@temporalio/workflow';
import type * as actividades from './actividades';

const act = proxyActivities<typeof actividades>({
  startToCloseTimeout: '10 seconds',
  retry: { maximumAttempts: 3 },
});

export async function procesoInscripcion(s: SolicitudInscripcion): Promise<ResultadoInscripcion> {
  const reserva = await act.reservarCupo(s.seccionId, s.estudianteId);
  try {
    await act.cobrar(s.estudianteId, s.monto, s.claveIdempotencia);
  } catch (e) {
    await act.liberarCupo(reserva);                         // compensación
    return { estado: 'RECHAZADA', motivo: 'Pago no aceptado' };
  }
  await act.confirmar(reserva);
  await act.prepararAula(s.seccionId, s.estudianteId);
  await act.notificar(s.estudianteId, 'inscripcion-confirmada');
  return { estado: 'CONFIRMADA', reservaId: reserva.id };
}`,
};

