import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleCheck,
  LayoutDashboard,
  Package,
  Pause,
  Play,
  Search,
  ShieldCheck,
  ShoppingBasket,
  Store,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { initialState, money, seedProducts } from "../../domain";
const PREVIEW_STATE = initialState();
const PREVIEW_SALES = PREVIEW_STATE.sales.filter(
  (sale) => sale.status === "Completada",
);
const PREVIEW_TOTAL = PREVIEW_SALES.reduce(
  (total, sale) => total + sale.total,
  0,
);
const PREVIEW_LOW_STOCK = Object.values(PREVIEW_STATE.branches).reduce(
  (total, branch) =>
    total +
    branch.products.filter((product) => product.stock < product.min).length,
  0,
);
const SCENES = [
  {
    label: "Organización",
    title: "Todas tus marcas, en una mirada.",
    description: "Empieza por el conjunto y entra al local que necesites.",
    icon: LayoutDashboard,
  },
  {
    label: "Indicadores",
    title: "Las cuentas claras en cada nivel.",
    description: "Ventas y stock de la organización, la marca o el local.",
    icon: Wallet,
  },
  {
    label: "Inventario",
    title: "Que no falte lo de siempre.",
    description: "Anticípate al stock bajo y a los vencimientos.",
    icon: Package,
  },
  {
    label: "Punto de venta",
    title: "Una atención más simple.",
    description: "Del producto al vuelto, en unos pocos pasos.",
    icon: ShoppingBasket,
  },
] as const;
const ITEMS = [1, 3, 2, 5, 4, 8].map((id) =>
  seedProducts.find((product) => product.id === id)!,
);
const bars = [24, 36, 32, 51, 45, 69, 61, 84, 72, 95, 78, 88];
export function ProductTour({
  brandName = "Blueprint",
}: {
  brandName?: string;
}) {
  const reduced = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [scene, setScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(
    () => typeof document === "undefined" || !document.hidden,
  );
  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);
  const playing = !reduced && !paused && inView && visible;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setScene((s) => (s + 1) % SCENES.length),
      5600,
    );
    return () => window.clearTimeout(timer);
  }, [playing, scene]);
  const choose = (n: number) => {
    setScene(n);
    setPaused(true);
  };
  return (
    <div
      className="product-tour"
      ref={ref}
      data-scene={scene}
      data-playing={playing}
    >
      <div className="tour-workspace" aria-hidden="true">
        <aside className="tour-sidebar">
          <div className="tour-brand">
            <span>
              <Store size={18} />
            </span>
            {brandName.toLowerCase()}
            <em>.</em>
          </div>
          <div className="tour-business">
            <span>{scene < 2 ? "BV" : "DP"}</span>
            <div>
              {scene < 2 ? "Comercial Barrio Vivo" : "Almacén Don Pedro"}
              <small>
                {scene < 2 ? "2 marcas · 4 sucursales" : "Sucursal Providencia"}
              </small>
            </div>
            <ChevronRight size={12} />
          </div>
          <small className="tour-nav-label">TU NEGOCIO</small>
          {[
            [LayoutDashboard, "Resumen", 0],
            [ShoppingBasket, "Punto de venta", 3],
            [Package, "Inventario", 2],
            [Wallet, "Caja y turnos", -1],
            [Users, "Clientes", -1],
          ].map(([Icon, label, id]) => {
            const I = Icon as typeof Store;
            return (
              <div
                key={String(label)}
                className={
                  "tour-nav " +
                  (scene === id || (scene === 1 && id === 0) ? "active" : "")
                }
              >
                <I size={16} />
                <span>{String(label)}</span>
                {id === 2 && <b>3</b>}
              </div>
            );
          })}
          <div className="tour-sidebar-tip">
            <ShieldCheck size={17} />
            <strong>Cada rol, su espacio.</strong>
            <p>Las herramientas que tu equipo necesita.</p>
          </div>
          <div className="tour-profile">
            <span>{scene === 3 ? "JM" : scene === 2 ? "DP" : "VL"}</span>
            <div>
              {scene === 3
                ? "Javiera Muñoz"
                : scene === 2
                  ? "Diego Pérez"
                  : "Vicente López"}
              <small>
                {scene === 3
                  ? "Cajera"
                  : scene === 2
                    ? "Inventario"
                    : "Propietario"}
              </small>
            </div>
            <span className="tour-online" />
          </div>
        </aside>
        <div className="tour-main">
          <div className="tour-topbar">
            <span>
              {scene < 2 ? "Organización" : "Almacén Don Pedro"}{" "}
              <ChevronRight size={12} />{" "}
              <b>
                {scene === 2
                  ? "Inventario"
                  : scene === 3
                    ? "Punto de venta"
                    : "Resumen general"}
              </b>
            </span>
            <span className="tour-demo">VISTA DE EJEMPLO</span>
            <span className="tour-branch">
              <Store size={12} />{" "}
              {scene < 2 ? "Todas las marcas" : "Providencia"}
            </span>
          </div>
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              className="tour-scene"
              key={scene}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : -7 }}
              transition={{
                duration: reduced ? 0 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {scene < 2 ? (
                <Overview focus={scene === 1} reduced={reduced} />
              ) : scene === 2 ? (
                <InventoryScene reduced={reduced} />
              ) : (
                <POSScene reduced={reduced} />
              )}
            </motion.div>
          </AnimatePresence>
          <div className="tour-status">
            <span>
              <span className="tour-online" />{" "}
              {scene === 3
                ? "Stock y caja conectados"
                : scene < 2
                  ? "Organización · 2 marcas · 4 sucursales"
                  : "Inventario por sucursal"}
            </span>
            <span>Datos ficticios · CLP</span>
          </div>
        </div>
      </div>
      <div className="tour-story">
        <div className="tour-caption">
          <span className="tour-step">
            0{scene + 1}
            <i>/ 04</i>
          </span>
          <div>
            <strong>{SCENES[scene].title}</strong>
            <p>{SCENES[scene].description}</p>
          </div>
        </div>
        <div
          className="tour-controls"
          aria-label="Recorrido visual del producto"
        >
          {SCENES.map((s, i) => {
            const I = s.icon;
            return (
              <button
                type="button"
                key={s.label}
                className={scene === i ? "active" : ""}
                aria-label={"Ver escena: " + s.label}
                aria-pressed={scene === i}
                onClick={() => choose(i)}
              >
                <I size={14} />
                <span>{s.label}</span>
                {scene === i && (
                  <span
                    key={scene + "-" + playing}
                    className="tour-timer"
                    style={{
                      animationPlayState: playing ? "running" : "paused",
                    }}
                  />
                )}
              </button>
            );
          })}
          <button
            type="button"
            className="tour-play"
            aria-label={
              paused || reduced ? "Reproducir recorrido" : "Pausar recorrido"
            }
            disabled={reduced}
            title={
              reduced
                ? "Movimiento reducido: selecciona una escena manualmente"
                : undefined
            }
            onClick={() => setPaused((p) => !p)}
          >
            {paused || reduced ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
      </div>
      <p className="sr-only">
        Vista decorativa con datos ficticios de una organización chilena con dos
        marcas y cuatro sucursales. Las escenas no realizan ventas ni modifican
        el inventario de la demostración.
        {reduced
          ? " La reproducción automática está desactivada por tu preferencia de movimiento reducido."
          : ""}
      </p>
    </div>
  );
}
function Overview({ focus, reduced }: { focus: boolean; reduced: boolean }) {
  return (
    <>
      <div className="tour-heading">
        <div>
          <small>ORGANIZACIÓN · COMERCIAL BARRIO VIVO</small>
          <h3>Resumen de la organización</h3>
          <p>Dos marcas y cuatro sucursales, en una mirada.</p>
        </div>
        <div className="tour-fake-button">
          <Store size={13} /> Ver marcas
        </div>
      </div>
      <div className={"tour-metrics " + (focus ? "is-highlighted" : "")}>
        {[
          {
            label: "Ventas registradas",
            value: money(PREVIEW_TOTAL),
            detail: "En 4 sucursales",
            icon: Wallet,
          },
          {
            label: "Transacciones",
            value: String(PREVIEW_SALES.length),
            detail: "2 marcas comerciales",
            icon: ShoppingBasket,
          },
          {
            label: "Productos por reponer",
            value: String(PREVIEW_LOW_STOCK),
            detail: "En toda la organización",
            icon: Package,
          },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: reduced ? 0 : i * 0.08 }}
          >
            <div>
              <span>{m.label}</span>
              <m.icon size={14} />
            </div>
            <strong>{m.value}</strong>
            <small className={i === 0 ? "positive" : i === 2 ? "warning" : ""}>
              {m.detail}
            </small>
          </motion.div>
        ))}
      </div>
      <div className="tour-overview-grid">
        <div className="tour-chart-card">
          <div className="tour-card-heading">
            <strong>El ritmo de tus ventas</strong>
            <span>
              <i /> Serie ilustrativa
            </span>
          </div>
          <div className="tour-chart">
            <div className="tour-axis">
              <span>$60k</span>
              <span>$40k</span>
              <span>$20k</span>
              <span>$0</span>
            </div>
            <div className="tour-bar-area">
              <div className="tour-gridlines">
                <i />
                <i />
                <i />
                <i />
              </div>
              {bars.map((h, i) => (
                <div className="tour-bar-slot" key={i}>
                  <motion.div
                    initial={reduced ? false : { height: "5%" }}
                    animate={{ height: h + "%" }}
                    transition={{
                      duration: reduced ? 0 : 0.65,
                      delay: reduced ? 0 : i * 0.025,
                    }}
                    className={
                      (focus && i === 9 ? "peak " : "") +
                      (i % 3 === 0 ? "strong" : "")
                    }
                  />
                  <small>{i % 2 === 0 ? 9 + i / 2 + ":00" : ""}</small>
                </div>
              ))}
            </div>
          </div>
          <div className="tour-chart-foot">
            <span>Vista de ejemplo</span>
            <b>Por hora</b>
            <span>Ventas en CLP</span>
          </div>
          {focus && (
            <motion.div
              className="tour-chart-callout"
              initial={reduced ? false : { opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: reduced ? 0 : 0.35 }}
            >
              <ArrowUpRight size={15} />
              <span>
                Mira el conjunto<strong>Baja al detalle de cada local</strong>
              </span>
            </motion.div>
          )}
        </div>
        <div className="tour-alerts">
          <div className="tour-card-heading">
            <strong>Por reponer</strong>
            <span className="tour-count">{PREVIEW_LOW_STOCK}</span>
          </div>
          {[ITEMS[0], ITEMS[3], ITEMS[5]].map((p) => (
            <div className="tour-alert" key={p.name}>
              <span>{p.emoji}</span>
              <div>
                <strong>{p.name}</strong>
                <small>
                  Providencia · Quedan {p.stock} · Mín. {p.min}
                </small>
              </div>
              <ChevronRight size={12} />
            </div>
          ))}
          <div className="tour-alert-link">
            Revisar inventario <ArrowRight size={12} />
          </div>
        </div>
      </div>
      <div className="tour-recent">
        <span>
          <CircleCheck size={15} /> Última venta registrada
        </span>
        <strong>$12.480</strong>
        <small>Tarjeta · 14:42</small>
      </div>
    </>
  );
}
function PlusMark() {
  return <span style={{ fontSize: 17, lineHeight: 1 }}>+</span>;
}
function InventoryScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <div className="tour-heading">
        <div>
          <small>ALMACÉN DON PEDRO · PROVIDENCIA</small>
          <h3>Tu inventario, al día.</h3>
          <p>Anticípate a lo que tus vecinos necesitan.</p>
        </div>
        <div className="tour-fake-button">
          <Package size={13} /> Recibir productos
        </div>
      </div>
      <div className="tour-inventory-summary">
        <span>
          <Package size={15} />
          <b>{PREVIEW_STATE.branches.Providencia.products.length}</b> productos
        </span>
        <span>
          <i />{" "}
          {
            PREVIEW_STATE.branches.Providencia.products.filter(
              (product) => product.stock < product.min,
            ).length
          }{" "}
          por reponer
        </span>
        <span>Existencias de Providencia</span>
      </div>
      <div className="tour-inventory-search">
        <Search size={14} />
        <span>Buscar productos…</span>
        <small>Todas las categorías⌄</small>
      </div>
      <div className="tour-stock-table">
        <div className="tour-stock-head">
          <span>Producto</span>
          <span>Precio</span>
          <span>Existencias</span>
          <span>Estado</span>
        </div>
        {ITEMS.slice(0, 5).map((p, i) => (
          <motion.div
            key={p.name}
            className={"tour-stock-row " + (i === 0 ? "highlight" : "")}
            initial={reduced ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduced ? 0 : i * 0.06, duration: 0.3 }}
          >
            <div>
              <span className="tour-product-icon">{p.emoji}</span>
              <span>
                <strong>{p.name}</strong>
                <small>
                  {p.unit} · {p.category}
                </small>
              </span>
            </div>
            <span>{money(p.price)}</span>
            <span>
              <b>{p.stock}</b> un.
            </span>
            <span>
              <i className={p.stock < p.min ? "low" : "ok"}>
                {p.stock < p.min ? "Reponer" : "Disponible"}
              </i>
            </span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="tour-restock-note"
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduced ? 0 : 0.45 }}
      >
        <Truck size={18} />
        <div>
          <strong>Tu próxima entrega está en camino</strong>
          <small>Colun · 24 unidades de leche · Mañana, 09:00</small>
        </div>
        <Check size={17} />
      </motion.div>
    </>
  );
}
function POSScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <div className="tour-heading">
        <div>
          <small>ALMACÉN DON PEDRO · CAJA 01 · PROVIDENCIA</small>
          <h3>Cerca de tus vecinos.</h3>
          <p>Una venta sencilla, de principio a fin.</p>
        </div>
        <span className="tour-open">
          <i /> Caja 01 abierta
        </span>
      </div>
      <div className="tour-pos-grid">
        <div>
          <div className="tour-inventory-search">
            <Search size={14} />
            <span>Busca o escanea un producto</span>
          </div>
          <div className="tour-product-grid">
            {ITEMS.slice(0, 6).map((p, i) => (
              <motion.div
                key={p.name}
                className={i < 2 ? "selected" : ""}
                initial={reduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: reduced ? 0 : i * 0.045 }}
              >
                <span>{p.emoji}</span>
                <strong>{p.name}</strong>
                <small>{p.unit}</small>
                <div>
                  <b>{money(p.price)}</b>
                  <span>{i < 2 ? <Check size={12} /> : <PlusMark />}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="tour-cart">
          <div className="tour-card-heading">
            <strong>Venta actual</strong>
            <ShoppingBasket size={15} />
          </div>
          <small>3 productos · Cliente de barrio</small>
          {[
            [ITEMS[0], 2],
            [ITEMS[1], 1],
          ].map(([item, qty]) => {
            const p = item as (typeof ITEMS)[number];
            return (
              <div className="tour-cart-row" key={p.name}>
                <span>{p.emoji}</span>
                <div>
                  <strong>{p.name}</strong>
                  <small>
                    {String(qty)} × {money(p.price)}
                  </small>
                </div>
                <b>{money(p.price * Number(qty))}</b>
              </div>
            );
          })}
          <div className="tour-cart-total">
            <span>Total a pagar</span>
            <strong>$4.770</strong>
          </div>
          <div className="tour-cash-line">
            <span>Recibido</span>
            <b>$5.000</b>
          </div>
          <div className="tour-cash-line">
            <span>Tu vuelto</span>
            <b>$230</b>
          </div>
          <motion.div
            className="tour-paid"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : 1.5 }}
          >
            <CircleCheck size={17} />
            <span>
              Venta de ejemplo<strong>Stock actualizado ✓</strong>
            </span>
          </motion.div>
        </div>
      </div>
    </>
  );
}
