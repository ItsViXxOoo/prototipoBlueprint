import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Store,
  Package,
  ShoppingBasket,
  ChartNoAxesCombined,
  ShieldCheck,
  ChevronRight,
  Leaf,
} from "lucide-react";
import { Button } from "./components/ui";
import { roles } from "./domain";
import { SkylineFreelanceHero } from "./components/ui/skyline-freelance-hero";
export function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand-mark">
        <Store size={22} />
      </span>
      blueprint<span className="brand-dot">.</span>
    </Link>
  );
}
export function Landing() {
  const navigate = useNavigate();
  return (
    <div className="landing">
      <main>
        <SkylineFreelanceHero
          brandName="Blueprint"
          headlineLine1="Tu almacén, en orden."
          headlineLine2="Tu día, más simple."
          subheadline="Ventas, inventario y cuentas claras, en un solo lugar. Dedica menos tiempo a administrar y más a tus vecinos."
          primaryCtaLabel="Explorar demostración"
          navCtaLabel="Ingresar a la demo"
          secondaryCtaLabel="Conocer el producto"
          navItems={[
            { label: "El producto", href: "#producto" },
            { label: "Para tu equipo", href: "#equipo" },
            { label: "Preguntas", href: "#preguntas" },
          ]}
          theme="light"
          ctaVariant="app"
          tiltAngle={18}
          showTrustedBy={false}
          secondaryCtaHref="#producto"
          onPrimaryCtaClick={() => navigate("/demo")}
        />
      </main>
      <section className="local-strip">
        <span>
          La tecnología cambia.
          <br />
          <strong>La confianza del barrio se queda.</strong>
        </span>
        <div>
          <Store /> Almacenes de barrio
        </div>
        <div>
          <ShoppingBasket /> Minimarkets
        </div>
        <div>
          <Leaf /> Negocios familiares
        </div>
      </section>
      <section id="producto" className="landing-section">
        <div className="section-heading">
          <span className="eyebrow">TODO LO QUE NECESITAS, NADA DE MÁS</span>
          <h2>
            De abrir la cortina
            <br />a cerrar la caja.
          </h2>
          <p>
            Una herramienta que entiende cómo funciona tu almacén.
            <br />
            Cada tarea tiene su lugar. Cada número, una explicación.
          </p>
        </div>
        <div className="feature-grid">
          <article className="feature-card feature-wide">
            <span className="icon-square">
              <ShoppingBasket />
            </span>
            <h3>
              Atiende rápido.
              <br />
              Vende con tranquilidad.
            </h3>
            <p>
              Busca productos, arma la venta y calcula el vuelto. El inventario
              se actualiza con cada compra.
            </p>
            <Link to="/app/cashier/pos">
              Conoce el punto de venta <ArrowUpRight size={16} />
            </Link>
            <div className="receipt-art">
              <span>ALMACÉN DON PEDRO</span>
              <small>El sabor de nuestro barrio</small>
              <hr />
              <p>
                Leche Colun <b>$1.290</b>
              </p>
              <p>
                Pan marraqueta <b>$2.190</b>
              </p>
              <hr />
              <p>
                Total <b>$3.480</b>
              </p>
              <div>
                <Check size={14} /> Venta registrada
              </div>
            </div>
          </article>
          <article className="feature-card">
            <span className="icon-square">
              <Package />
            </span>
            <h3>
              Que no falte
              <br />
              lo de siempre.
            </h3>
            <p>Existencias claras, alertas a tiempo y recepciones ordenadas.</p>
            <div className="stock-example">
              <span>🥛</span>
              <div>
                Leche entera Colun<small>8 unidades disponibles</small>
              </div>
              <span className="badge amber">Reponer</span>
            </div>
            <Link to="/app/inventory/inventario">
              Explora el inventario <ArrowUpRight size={16} />
            </Link>
          </article>
          <article className="feature-card">
            <span className="icon-square">
              <ChartNoAxesCombined />
            </span>
            <h3>
              Tus números,
              <br />
              sin vueltas.
            </h3>
            <p>
              Ventas, fiados y caja. Entiende cómo va tu negocio para decidir
              mejor.
            </p>
            <div className="mini-stats">
              <span>
                Ventas del día<strong>$284.590</strong>
              </span>
              <span className="text-green">↗ 12,8%</span>
            </div>
            <Link to="/app/owner/dashboard">
              Mira el resumen <ArrowUpRight size={16} />
            </Link>
          </article>
        </div>
      </section>
      <section id="equipo" className="team-section">
        <div>
          <span className="eyebrow">UN EQUIPO, LA MISMA DIRECCIÓN</span>
          <h2>
            Cada persona tiene
            <br />
            su espacio.
          </h2>
          <p>
            Desde quien atiende la caja hasta quien dirige el negocio.
            <br />
            Seis experiencias con las herramientas y permisos adecuados.
          </p>
          <Button asChild variant="outline">
            <Link to="/demo">
              Explorar los seis roles <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <div className="team-orbit">
          {roles.slice(0, 5).map((r, i) => (
            <Link to={"/app/" + r.id + "/" + r.home} key={r.id}>
              <span className={"avatar color-" + i}>{r.initials}</span>
              <div>
                <strong>{r.short}</strong>
                <small>{r.scope}</small>
              </div>
              <ChevronRight size={17} />
            </Link>
          ))}
        </div>
      </section>
      <section id="preguntas" className="landing-section faq">
        <div>
          <span className="eyebrow">ANTES DE EMPEZAR</span>
          <h2>
            Todo claro,
            <br />
            desde el principio.
          </h2>
        </div>
        <div>
          {[
            [
              "¿Qué puedo hacer en esta demostración?",
              "Puedes vender, recibir productos, revisar caja, gestionar solicitudes y cambiar de rol. Todas las operaciones usan datos ficticios y se mantienen mientras esta pestaña esté abierta.",
            ],
            [
              "¿Necesito crear una cuenta?",
              "No. Elige uno de los seis roles e ingresa directamente. No pedimos correos, contraseñas ni datos de pago.",
            ],
            [
              "¿Las ventas y boletas son reales?",
              "No. Los cobros, documentos y conexiones son simulados. No se transmite información al SII ni a proveedores de pago.",
            ],
            [
              "¿Puedo explorar más de una sucursal?",
              "Sí. Como propietario puedes alternar entre Providencia y Ñuñoa. Los demás perfiles acceden a su sucursal asignada.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span>+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="final-cta">
        <span className="icon-square">
          <Store />
        </span>
        <h2>
          Un mejor día para tu almacén
          <br />
          empieza con un poco de orden.
        </h2>
        <Button asChild>
          <Link to="/demo">
            Explorar demostración <ArrowRight size={17} />
          </Link>
        </Button>
        <small>Sin registro. Sin compromisos. A tu ritmo.</small>
      </section>
      <footer>
        <Brand />
        <span>Software para los negocios que dan vida al barrio.</span>
        <span>Hecho para Chile · Prototipo 2026</span>
      </footer>
    </div>
  );
}
export function RolePicker() {
  return (
    <div className="role-page">
      <header>
        <Brand />
        <Link to="/">
          Volver al inicio <ArrowUpRight size={16} />
        </Link>
      </header>
      <main>
        <span className="eyebrow">UN MISMO NEGOCIO. SEIS PERSPECTIVAS.</span>
        <h1>¿Desde dónde quieres explorar?</h1>
        <p>
          Elige un rol y conoce su día a día en Almacén Don Pedro.
          <br />
          Sin contraseñas, con todo listo para probar.
        </p>
        <div className="roles-grid">
          {roles.map((r, i) => {
            const Icon = [
              ChartNoAxesCombined,
              Store,
              ShieldCheck,
              ShoppingBasket,
              Package,
              ShieldCheck,
            ][i];
            return (
              <article key={r.id}>
                <div className="role-card-top">
                  <span className={"icon-square color-" + i}>
                    <Icon />
                  </span>
                  <span className="badge">{r.scope}</span>
                </div>
                <h2>{r.name}</h2>
                <p>{r.description}</p>
                <Button variant={i === 0 ? "default" : "outline"} asChild>
                  <Link to={"/app/" + r.id + "/" + r.home}>
                    Entrar como {r.short.toLowerCase()} <ArrowRight size={16} />
                  </Link>
                </Button>
              </article>
            );
          })}
        </div>
        <p className="demo-explainer">
          <ShieldCheck size={16} /> Entorno de demostración · Datos ficticios ·
          Ninguna operación es real
        </p>
      </main>
    </div>
  );
}
