// Ejemplos de Diseño y arquitectura sobre la plataforma de cursos.
// Java 17 o posterior y TypeScript 5.
import type {CodePair} from './design';

export const stranglerExample: CodePair = {
  java: `// Spring Cloud Gateway: certificados va al sistema nuevo; el resto, al antiguo.
@Configuration
class RutasMigracion {
  @Bean
  RouteLocator rutas(RouteLocatorBuilder rutas, PorcentajeMigracion pct) {
    return rutas.routes()
        .route("certificados-nuevo", r -> r
            .path("/certificados/**")
            .and().predicate(ex -> pct.enviarAlNuevo("certificados", usuario(ex)))
            .uri("http://certificados.interno"))
        .route("legado", r -> r
            .path("/**")
            .uri("http://legado-php.interno"))
        .build();
  }
}

// Decide por usuario, de forma estable, según un porcentaje configurable.
@Component
class PorcentajeMigracion {
  private final Configuracion config;   // p. ej. certificados = 25

  boolean enviarAlNuevo(String funcionalidad, String usuarioId) {
    int pct = config.porcentaje(funcionalidad);
    return Math.floorMod(usuarioId.hashCode(), 100) < pct;
  }
}`,
  typescript: `// Proxy con Express: decide a qué sistema enviar cada petición.
import { createProxyMiddleware } from 'http-proxy-middleware';

const legado = createProxyMiddleware({ target: 'http://legado-php.interno', changeOrigin: true });
const certificados = createProxyMiddleware({ target: 'http://certificados.interno', changeOrigin: true });

const porcentaje: Record<string, number> = { certificados: 25 };   // desde configuración

function alNuevo(funcionalidad: string, usuarioId: string): boolean {
  let h = 0;
  for (const ch of usuarioId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % 100 < (porcentaje[funcionalidad] ?? 0);    // estable por usuario
}

app.use('/certificados', (req, res, next) =>
  alNuevo('certificados', req.user.id) ? certificados(req, res, next) : legado(req, res, next));

app.use(legado);   // todo lo demás sigue en el sistema antiguo`,
};

export const fitnessExample: CodePair = {
  java: `@AnalyzeClasses(packages = "cursos", importOptions = ImportOption.DoNotIncludeTests.class)
class ArquitecturaTest {

  // ADR 012: el dominio no depende de frameworks ni de infraestructura.
  @ArchTest
  static final ArchRule dominioIndependiente = noClasses()
      .that().resideInAPackage("..dominio..")
      .should().dependOnClassesThat()
      .resideInAnyPackage("org.springframework..", "jakarta.persistence..", "..infraestructura..")
      .because("ADR 012: el dominio debe poder probarse sin frameworks");

  // Capas: web → aplicación → dominio, nunca al revés.
  @ArchTest
  static final ArchRule capas = layeredArchitecture().consideringAllDependencies()
      .layer("Web").definedBy("..web..")
      .layer("Aplicacion").definedBy("..aplicacion..")
      .layer("Dominio").definedBy("..dominio..")
      .whereLayer("Web").mayNotBeAccessedByAnyLayer()
      .whereLayer("Aplicacion").mayOnlyBeAccessedByLayers("Web")
      .whereLayer("Dominio").mayOnlyBeAccessedByLayers("Aplicacion", "Web");

  // Módulos sin ciclos.
  @ArchTest
  static final ArchRule sinCiclos =
      slices().matching("cursos.(*)..").should().beFreeOfCycles();
}`,
  typescript: `// .dependency-cruiser.cjs — se ejecuta en la CI con \`depcruise src\`
module.exports = {
  forbidden: [
    {
      name: 'dominio-independiente',
      comment: 'ADR 012: el dominio no depende de frameworks ni infraestructura',
      severity: 'error',
      from: { path: '^src/dominio' },
      to: { path: ['^src/infraestructura', 'node_modules/(express|typeorm|prisma)'] },
    },
    {
      name: 'sin-ciclos',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
  ],
};

// Fitness function de rendimiento con k6: falla si el p95 supera 300 ms.
// export const options = {
//   thresholds: { 'http_req_duration{endpoint:busqueda}': ['p(95)<300'] },
// };`,
};

