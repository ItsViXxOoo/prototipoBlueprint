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
import { useState } from "react";
import { Button } from "./components/ui";
import { roles, type Role } from "./domain";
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
          subheadline="Ventas, inventario y caja claros en cada local. Si tienes varias marcas, mira todo el negocio sin perder la sencillez de tu almacén."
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
              se actualiza con cada venta y recepción.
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
              Ventas, fiados y caja por sucursal, marca o toda tu organización.
              Decide con el contexto correcto.
            </p>
            <div className="mini-stats">
              <span>
                Ventas registradas · ejemplo<strong>$37.620</strong>
              </span>
              <span className="text-green">4 sucursales</span>
            </div>
            <Link to="/app/owner/dashboard">
              Ver resumen de organización <ArrowUpRight size={16} />
            </Link>
          </article>
        </div>
      </section>
      <section
        className="structure-section landing-section"
        aria-labelledby="structure-title"
      >
        <div className="section-heading">
          <span className="eyebrow">UN LOCAL O VARIAS MARCAS</span>
          <h2 id="structure-title">
            Todo tu negocio, sin perder de vista cada local.
          </h2>
          <p>
            Entra directo a tu sucursal si tienes un almacén. Si tu negocio
            crece, revisa la organización, elige una marca y baja al detalle de
            cada sucursal.
          </p>
        </div>
        <div
          className="structure-example"
          aria-label="Ejemplo de organización con dos marcas y cuatro sucursales"
        >
          <div className="structure-root">
            <Store size={19} />
            <div>
              <small>ORGANIZACIÓN</small>
              <strong>Comercial Barrio Vivo</strong>
            </div>
          </div>
          <div className="structure-brands">
            <div>
              <small>MARCA COMERCIAL</small>
              <strong>Almacén Don Pedro</strong>
              <span>Providencia · Ñuñoa</span>
            </div>
            <div>
              <small>MARCA COMERCIAL</small>
              <strong>La Despensa</strong>
              <span>La Reina · Las Condes</span>
            </div>
          </div>
          <p>
            Los datos de cada sucursal se mantienen separados. Cada persona ve
            solo los lugares que tiene autorizados.
          </p>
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
            Seis perfiles para operar el negocio y uno para administrar la
            plataforma, cada cual con su ámbito autorizado.
          </p>
          <Button asChild variant="outline">
            <Link to="/demo">
              Explorar los siete roles <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <div className="team-orbit">
          {roles
            .filter((role) => role.id !== "superadmin")
            .map((r, i) => (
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
              "No. Elige uno de los siete roles e ingresa directamente. No pedimos correos, contraseñas ni datos de pago.",
            ],
            [
              "¿Las ventas y boletas son reales?",
              "No. Los cobros, documentos y conexiones son simulados. No se transmite información al SII ni a proveedores de pago.",
            ],
            [
              "¿Cómo funciona si tengo varias marcas o sucursales?",
              "El propietario puede partir por el resumen de su organización y bajar a cada marca o local. El Administrador General ve sus marcas asignadas; los perfiles de tienda llegan directo a sus sucursales autorizadas.",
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
  const [selectedRole, setSelectedRole] = useState<Role>("owner");
  const selected = roles.find((role) => role.id === selectedRole)!;
  const rolePreview: Record<Role, { entry: string; tasks: string[] }> = {
    owner: { entry: "Resumen de organización", tasks: ["Ver las dos marcas", "Comparar sucursales", "Gestionar equipo y permisos"] },
    generalAdmin: { entry: "Resumen de La Despensa", tasks: ["Supervisar sucursales asignadas", "Revisar ventas e inventario", "Resolver solicitudes"] },
    admin: { entry: "Dashboard de Providencia", tasks: ["Coordinar caja y ventas", "Gestionar compras", "Revisar incidencias"] },
    supervisor: { entry: "Caja y turnos", tasks: ["Revisar cajas y cierres", "Autorizar solicitudes", "Atender diferencias"] },
    cashier: { entry: "Punto de venta", tasks: ["Buscar productos", "Registrar ventas", "Solicitar autorizaciones"] },
    inventory: { entry: "Inventario", tasks: ["Consultar existencias", "Recibir mercadería", "Proponer reposición"] },
    superadmin: { entry: "Administración de plataforma", tasks: ["Ver organizaciones de ejemplo", "Revisar soporte", "Consultar actividad técnica"] },
  };
  return (
    <div className="role-page">
      <header>
        <Brand />
        <Link to="/">
          Volver al inicio <ArrowUpRight size={16} />
        </Link>
      </header>
      <main>
        <span className="eyebrow">ACCESO DE DEMOSTRACIÓN · SIETE PERFILES</span>
        <h1>Elige cómo quieres explorar Blueprint</h1>
        <p>
          Cada perfil abre las herramientas y los lugares que tiene asignados.
          <br />
          Selecciona uno para ver su recorrido o entra directamente.
        </p>
        <section className="role-preview" aria-live="polite" aria-label="Vista previa del perfil elegido">
          <div className="role-preview-lead">
            <span className="eyebrow">PERFIL SELECCIONADO</span>
            <span className="role-preview-avatar">{selected.initials}</span>
            <div><h2>{selected.name}</h2><p>{selected.scope}</p></div>
          </div>
          <div className="role-preview-details">
            <small>AL ENTRAR VERÁS</small>
            <strong>{rolePreview[selectedRole].entry}</strong>
            <div>{rolePreview[selectedRole].tasks.map((task) => <span key={task}><Check size={13} />{task}</span>)}</div>
          </div>
          <Button asChild><Link to={`/app/${selected.id}/${selected.home}`}>Entrar como {selected.short.toLowerCase()} <ArrowRight size={16} /></Link></Button>
        </section>
        <div className="roles-grid">
          {roles.map((r, i) => {
            const Icon = [
              ChartNoAxesCombined,
              ChartNoAxesCombined,
              Store,
              ShieldCheck,
              ShoppingBasket,
              Package,
              ShieldCheck,
            ][i];
            return (
              <article key={r.id} className={selectedRole === r.id ? "selected" : ""}>
                <button type="button" className="role-choice" aria-pressed={selectedRole === r.id} onClick={() => setSelectedRole(r.id)}>
                  <span className="role-card-top">
                    <span className={"icon-square color-" + i}><Icon /></span>
                    <span className="badge">{r.scope}</span>
                  </span>
                  <strong className="role-card-title">{r.name}</strong>
                  <span className="role-card-description">{r.description}</span>
                  <span className="role-choice-feedback">{selectedRole === r.id ? "Perfil seleccionado" : "Ver recorrido"}<ChevronRight size={16} /></span>
                </button>
                <Link className="role-direct-link" to={`/app/${r.id}/${r.home}`}>Entrar directamente <ArrowRight size={15} /></Link>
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
