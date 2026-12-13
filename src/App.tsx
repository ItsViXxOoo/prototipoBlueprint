import { StyledSelect } from "./components/ui/styled-select";
import {
  useState,
  useEffect,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import {
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  useParams,
  useLocation,
} from "react-router-dom";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownToLine,
  Plus,
  Search,
  Package,
  ShoppingBasket,
  LayoutDashboard,
  Wallet,
  Users,
  Truck,
  CalendarDays,
  ChartNoAxesCombined,
  Store,
  Settings,
  ShieldCheck,
  ChevronRight,
  LogOut,
  Bell,
  Menu,
  X,
  Minus,
  Check,
  AlertTriangle,
  ReceiptText,
  RotateCcw,
  Globe,
  SlidersHorizontal,
} from "lucide-react";
import { Button, Modal } from "./components/ui";
import { Brand, Landing, RolePicker } from "./Landing";
import {
  roles,
  modules,
  access,
  can,
  money,
  initialState,
  validateCheckout,
  type State,
  type Role,
  type Module,
  type Product,
  type Sale,
} from "./domain";
const icons = {
  dashboard: LayoutDashboard,
  pos: ShoppingBasket,
  inventario: Package,
  ventas: ReceiptText,
  caja: Wallet,
  clientes: Users,
  compras: Truck,
  calendario: CalendarDays,
  reportes: ChartNoAxesCombined,
  sucursales: Store,
  equipo: Users,
  ajustes: Settings,
  plataforma: Globe,
  autorizaciones: ShieldCheck,
};
type Context = {
  state: State;
  role: Role;
  branch: string;
  update: (fn: (s: State) => void, message: string) => void;
  notify: (s: string) => void;
};
const Ctx = createContext<Context>(null!);
const useApp = () => useContext(Ctx);
function Tag({ children, tone = "" }: { children: ReactNode; tone?: string }) {
  return <span className={"badge " + tone}>{children}</span>;
}
function Empty({
  title = "No hay resultados",
  text = "Prueba con otra búsqueda o cambia los filtros.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <div className="empty">
      <Package size={30} />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
function Heading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div className="heading-actions">{children}</div>
    </div>
  );
}
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}
function Searchbox({
  value,
  onChange,
  placeholder = "Buscar por nombre o código…",
}: {
  value: string;
  onChange: (s: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="search">
      <Search size={17} />
      <input
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button onClick={() => onChange("")} aria-label="Limpiar búsqueda">
          <X size={14} />
        </button>
      )}
    </div>
  );
}
function download(name: string, rows: unknown[][]) {
  const csv =
    "\uFEFF" +
    rows
      .map((r) =>
        r.map((c) => '"' + String(c).replaceAll('"', '""') + '"').join(";"),
      )
      .join("\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
export default function App() {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname]);
  const [state, setState] = useState(initialState);
  const [toast, setToast] = useState("");
  const notify = (s: string) => {
    setToast(s);
    window.setTimeout(() => setToast(""), 4500);
  };
  function update(fn: (s: State) => void, message: string) {
    setState((prev) => {
      const next = structuredClone(prev);
      fn(next);
      next.audit.unshift("Ahora · " + message);
      return next;
    });
    notify(message);
  }
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/demo" element={<RolePicker />} />
        <Route
          path="/app/:role/:module"
          element={<Workspace state={state} update={update} notify={notify} />}
        />
        <Route
          path="*"
          element={
            <div className="not-found">
              <Brand />
              <h1>Esta página no está disponible</h1>
              <Button asChild>
                <Link to="/demo">Elegir un rol</Link>
              </Button>
            </div>
          }
        />
      </Routes>
      {toast && (
        <div className="toast" role="status">
          <Check size={18} />
          {toast}
          <button aria-label="Cerrar notificación" onClick={() => setToast("")}>
            <X size={16} />
          </button>
        </div>
      )}
    </>
  );
}
function Workspace({
  state,
  update,
  notify,
}: {
  state: State;
  update: Context["update"];
  notify: Context["notify"];
}) {
  const params = useParams();
  const role = roles.find((r) => r.id === params.role);
  const mod = modules.find((m) => m.id === params.module);
  const [chosenBranch, setBranch] = useState("Providencia");
  const [mobile, setMobile] = useState(false);
  const [notifications, setNotifications] = useState(false);
  if (!role) return <Navigate to="/demo" replace />;
  if (!mod || !access[role.id].includes(mod.id))
    return (
      <div className="not-found">
        <ShieldCheck size={42} />
        <h1>Este acceso no está habilitado</h1>
        <p>
          El rol {role.short.toLowerCase()} no tiene permiso para este módulo.
        </p>
        <Button asChild>
          <Link to={"/app/" + role.id + "/" + role.home}>
            Volver a mi espacio
          </Link>
        </Button>
      </div>
    );
  const branch =
    role.id === "owner" || role.id === "superadmin"
      ? chosenBranch
      : "Providencia";
  const base = "/app/" + role.id + "/";
  return (
    <Ctx.Provider value={{ state, role: role.id, branch, update, notify }}>
      <div className="workspace">
        <aside className={"sidebar " + (mobile ? "mobile-open" : "")}>
          <div className="sidebar-brand">
            <Brand />
            <button
              className="mobile-only"
              onClick={() => setMobile(false)}
              aria-label="Cerrar menú"
            >
              <X />
            </button>
          </div>
          <div className="business-switch">
            <span className="business-icon">
              <Store size={19} />
            </span>
            <div>
              <strong>{state.business}</strong>
              <small>
                {role.id === "superadmin"
                  ? "Vista de plataforma"
                  : "Mi empresa"}
              </small>
            </div>
          </div>
          <nav>
            {["TU NEGOCIO", "GESTIÓN", "ADMINISTRACIÓN"].map((group) => {
              const list = modules.filter(
                (m) => m.group === group && access[role.id].includes(m.id),
              );
              return (
                list.length > 0 && (
                  <div key={group}>
                    <span className="nav-label">{group}</span>
                    {list.map((m) => {
                      const I = icons[m.id];
                      return (
                        <NavLink
                          onClick={() => setMobile(false)}
                          to={base + m.id}
                          key={m.id}
                        >
                          <I size={18} />
                          <span>{m.name}</span>
                          {m.id === "autorizaciones" &&
                            state.requests.filter(
                              (q) =>
                                q.branch === branch && q.status === "Pendiente",
                            ).length > 0 && (
                              <i className="nav-count">
                                {
                                  state.requests.filter(
                                    (q) =>
                                      q.branch === branch &&
                                      q.status === "Pendiente",
                                  ).length
                                }
                              </i>
                            )}
                        </NavLink>
                      );
                    })}
                  </div>
                )
              );
            })}
          </nav>
          <div className="sidebar-bottom">
            <div className="demo-note">
              <span className="status-dot" /> Estás en la demostración
              <small>Explora con tranquilidad.</small>
            </div>
            <Link to="/demo" className="profile">
              <span className="avatar">{role.initials}</span>
              <div>
                <strong>{role.person}</strong>
                <small>{role.short} · Cambiar rol</small>
              </div>
              <LogOut size={16} />
            </Link>
          </div>
        </aside>
        <div className="workspace-body">
          <header className="app-header">
            <button
              className="mobile-only"
              aria-label="Abrir menú"
              onClick={() => setMobile(true)}
            >
              <Menu />
            </button>
            <div className="breadcrumb">
              Mi negocio <ChevronRight size={14} />
              <strong>{mod.name}</strong>
            </div>
            <div className="header-tools">
              <span className="demo-pill">DEMO</span>
              <label className="branch-select">
                <Store size={16} />
                <StyledSelect
                  aria-label="Sucursal activa"
                  value={branch}
                  disabled={role.id !== "owner" && role.id !== "superadmin"}
                  onChange={(e) => setBranch(e.target.value)}
                >
                  {Object.keys(state.branches).map((name) => (
                    <option key={name}>{name}</option>
                  ))}
                </StyledSelect>
              </label>
              <button
                aria-label="Ver notificaciones"
                className="notification-button"
                onClick={() => setNotifications(true)}
              >
                <Bell size={19} />
                <i />
              </button>
              <span className="avatar small">{role.initials}</span>
            </div>
          </header>
          <main className="app-content" key={role.id + branch}>
            <ModuleView module={mod.id} />
          </main>
          <footer className="app-footer">
            <span>
              <span className="status-dot" /> Datos locales de demostración
            </span>
            <span>Blueprint · Hecho para tu barrio</span>
          </footer>
        </div>
      </div>
      <Modal
        title="Tu negocio te avisa"
        open={notifications}
        onClose={() => setNotifications(false)}
      >
        <div className="notification-list">
          {state.branches[branch].products
            .filter((p) => state.settings.lowStock && p.stock < p.min)
            .map((p) => (
              <Link
                key={p.id}
                onClick={() => setNotifications(false)}
                to={base + "inventario"}
              >
                <span className="product-emoji">{p.emoji}</span>
                <div>
                  <strong>{p.name}</strong>
                  <p>
                    Quedan {p.stock} unidades. Mínimo: {p.min}.
                  </p>
                </div>
                <ChevronRight size={16} />
              </Link>
            ))}
          {(!state.settings.lowStock ||
            state.branches[branch].products.every((p) => p.stock >= p.min)) && (
            <Empty
              title={
                state.settings.lowStock ? "Todo al día" : "Avisos desactivados"
              }
              text={
                state.settings.lowStock
                  ? "No hay alertas de reposición."
                  : "Puedes reactivarlos desde Configuración."
              }
            />
          )}
        </div>
      </Modal>
    </Ctx.Provider>
  );
}
function ModuleView({ module }: { module: Module }) {
  switch (module) {
    case "dashboard":
      return <Dashboard />;
    case "pos":
      return <POS />;
    case "inventario":
      return <Inventory />;
    case "ventas":
      return <Sales />;
    case "caja":
      return <Cash />;
    case "autorizaciones":
      return <Approvals />;
    case "clientes":
      return <Customers />;
    case "compras":
      return <Purchases />;
    case "calendario":
      return <Calendar />;
    case "reportes":
      return <Reports />;
    case "sucursales":
      return <Branches />;
    case "equipo":
      return <Team />;
    case "ajustes":
      return <SettingsPage />;
    case "plataforma":
      return <Platform />;
  }
}
const chartData = [
  { hour: "09:00", ventas: 18000 },
  { hour: "10:00", ventas: 32000 },
  { hour: "11:00", ventas: 27000 },
  { hour: "12:00", ventas: 51000 },
  { hour: "13:00", ventas: 42000 },
  { hour: "14:00", ventas: 65000 },
  { hour: "15:00", ventas: 49590 },
];
function Chart() {
  return (
    <div
      className="chart"
      role="img"
      aria-label="Ventas de ejemplo por hora: 18 mil a 65 mil pesos"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 15, right: 12, bottom: 0, left: 0 }}
        >
          <defs>
            <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3c8b72" stopOpacity={0.17} />
              <stop offset="100%" stopColor="#3c8b72" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#edf0ee" />
          <XAxis
            dataKey="hour"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "#8a9690" }}
          />
          <YAxis
            tickFormatter={(v) => "$" + v / 1000 + "k"}
            tickLine={false}
            axisLine={false}
            width={44}
            tick={{ fontSize: 11, fill: "#8a9690" }}
          />
          <Tooltip
            formatter={(v) => money(Number(v))}
            contentStyle={{ border: "1px solid #e5ebe7", borderRadius: 10 }}
          />
          <Area
            type="monotone"
            dataKey="ventas"
            stroke="#348469"
            strokeWidth={2.5}
            fill="url(#chartFill)"
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
function Dashboard() {
  const { state, role, branch } = useApp();
  const [period, setPeriod] = useState("Hoy");
  const products = state.branches[branch].products;
  const sales = state.sales.filter((s) => s.branch === branch);
  const total = sales
    .filter((s) => s.status === "Completada")
    .reduce((n, s) => n + s.total, 0);
  return (
    <>
      <Heading
        title={
          role === "owner" ? "¡Buen día, Vicente! ☀️" : "Tu sucursal, al día"
        }
        description={
          "Esto es lo que pasa en " + state.business + " · " + branch + "."
        }
      >
        <StyledSelect
          aria-label="Período del resumen"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>Hoy</option>
          <option>Esta semana</option>
        </StyledSelect>
        <Button asChild>
          <Link to={"/app/" + role + "/pos"}>
            <Plus size={16} /> Nueva venta
          </Link>
        </Button>
      </Heading>
      <div className="date-line">
        <CalendarDays size={14} /> Viernes, 11 de diciembre de 2026{" "}
        <span>•</span>{" "}
        {period === "Hoy"
          ? "Resumen de hoy"
          : "Semana del 7 al 11 de diciembre"}
      </div>
      <div className="metrics">
        <Metric
          title="Ventas registradas"
          value={money(total + (period === "Hoy" ? 0 : 1249800))}
          detail={
            period === "Hoy"
              ? "Operaciones de esta sucursal"
              : "Incluye histórico de ejemplo"
          }
          icon={<Wallet />}
        />
        <Metric
          title="Transacciones"
          value={String(sales.length + (period === "Hoy" ? 0 : 186))}
          detail="Cada venta cuenta"
          icon={<ReceiptText />}
        />
        <Metric
          title="Productos por reponer"
          value={String(products.filter((p) => p.stock < p.min).length)}
          detail="Revisa tus alertas de stock"
          icon={<Package />}
          amber
        />
        <Metric
          title="Fiados pendientes"
          value={money(
            state.customers
              .filter((c) => c.branch === branch)
              .reduce((n, c) => n + c.debt, 0),
          )}
          detail="Saldos de tus clientes"
          icon={<Users />}
        />
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>El ritmo de tus ventas</h2>
              <p>Distribución por hora · Serie ilustrativa</p>
            </div>
            <Tag tone="green">● Ventas en CLP</Tag>
          </div>
          <Chart />
          <div className="chart-caption">
            <span>Tu hora más activa</span>
            <strong>14:00 — 15:00</strong>
            <span className="text-green">Una buena tarde en el barrio</span>
          </div>
        </section>
        <section className="panel attention">
          <div className="panel-heading">
            <h2>Necesita tu atención</h2>
            <Tag tone="amber">
              {products.filter((p) => p.stock < p.min).length}
            </Tag>
          </div>
          {products
            .filter((p) => p.stock < p.min)
            .slice(0, 3)
            .map((p) => (
              <Link to={"/app/" + role + "/inventario"} key={p.id}>
                <span className="product-emoji">{p.emoji}</span>
                <div>
                  <strong>{p.name}</strong>
                  <small>
                    Quedan {p.stock} · Mínimo {p.min}
                  </small>
                </div>
                <ChevronRight size={16} />
              </Link>
            ))}
          <Button variant="ghost" asChild>
            <Link to={"/app/" + role + "/inventario"}>
              Revisar inventario <ArrowRight size={15} />
            </Link>
          </Button>
          <div className="help-tip">
            <span>Un pequeño recordatorio</span>
            <p>
              Revisa los vencimientos de tus lácteos antes de recibir el próximo
              pedido.
            </p>
          </div>
        </section>
      </div>
      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>Últimas ventas</h2>
            <p>El movimiento de tu negocio, en tiempo real de demo.</p>
          </div>
          <Button variant="ghost" asChild>
            <Link to={"/app/" + role + "/ventas"}>
              Ver todas <ArrowRight size={15} />
            </Link>
          </Button>
        </div>
        <SaleTable sales={sales.slice(0, 5)} />
      </section>
      <div className="quick-links">
        <Link to={"/app/" + role + "/compras"}>
          <Truck />
          <div>
            <strong>Prepara tu próxima reposición</strong>
            <small>Pedidos y proveedores en un solo lugar</small>
          </div>
          <ArrowUpRight />
        </Link>
        <Link to={"/app/" + role + "/caja"}>
          <Wallet />
          <div>
            <strong>
              {state.branches[branch].open
                ? "Tu caja está abierta"
                : "¿Todo listo para abrir caja?"}
            </strong>
            <small>Revisa el estado de tu jornada</small>
          </div>
          <ArrowUpRight />
        </Link>
      </div>
    </>
  );
}
function Metric({
  title,
  value,
  detail,
  icon,
  amber = false,
}: {
  title: string;
  value: string;
  detail: string;
  icon: ReactNode;
  amber?: boolean;
}) {
  return (
    <div className="metric">
      <div>
        <span>{title}</span>
        <i className={amber ? "amber" : ""}>{icon}</i>
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}
function SaleTable({
  sales,
  onSelect,
}: {
  sales: Sale[];
  onSelect?: (s: Sale) => void;
}) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Venta</th>
            <th>Hora</th>
            <th>Responsable</th>
            <th>Medio de pago</th>
            <th>Estado</th>
            <th className="right">Total</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id}>
              <td>
                {onSelect ? (
                  <button className="text-button" onClick={() => onSelect(s)}>
                    {s.id}
                  </button>
                ) : (
                  <strong>{s.id}</strong>
                )}
              </td>
              <td>{s.time}</td>
              <td>{roles.find((r) => r.id === s.cashier)?.person}</td>
              <td>{s.method}</td>
              <td>
                <Tag tone={s.status === "Completada" ? "green" : "amber"}>
                  {s.status}
                </Tag>
              </td>
              <td className="right strong">{money(s.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!sales.length && (
        <Empty
          title="Todavía no hay ventas"
          text="Las ventas de este ámbito aparecerán aquí."
        />
      )}
    </div>
  );
}
function Inventory() {
  const { state, role, branch, update, notify } = useApp();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [category, setCategory] = useState("Todas");
  const [sort, setSort] = useState("name");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Product | null>(null);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [mode, setMode] = useState("");
  const [error, setError] = useState("");
  const ps = state.branches[branch].products;
  const filtered = ps
    .filter(
      (p) =>
        (p.name + " " + p.code).toLowerCase().includes(q.toLowerCase()) &&
        (category === "Todas" || p.category === category) &&
        (filter === "Todos" ||
          (filter === "Stock bajo" && p.stock < p.min) ||
          (filter === "Por vencer" && p.expiry <= "2026-12-15")),
    )
    .sort((a, b) =>
      sort === "stock" ? a.stock - b.stock : a.name.localeCompare(b.name),
    );
  const open = (p: Product, kind: string) => {
    setSelected(p);
    setMode(kind);
    setError("");
  };
  return (
    <>
      <Heading
        title="Inventario"
        description="Cada producto en su lugar. Cada existencia, bajo control."
      >
        {can(role, "catalog") && (
          <Button
            onClick={() => {
              setMode("nuevo");
              setError("");
            }}
          >
            <Plus size={16} /> Nuevo producto
          </Button>
        )}
      </Heading>
      <div className="inventory-summary">
        <span>
          <Package size={18} />
          <strong>{ps.length}</strong> productos en catálogo
        </span>
        <span className="text-amber">
          <AlertTriangle size={17} />
          <strong>{ps.filter((p) => p.stock < p.min).length}</strong> con stock
          bajo
        </span>
        <span>
          <CalendarDays size={17} />
          <strong>
            {ps.filter((p) => p.expiry <= "2026-12-15").length}
          </strong>{" "}
          próximos a vencer
        </span>
      </div>
      {!can(role, "stock") && (
        <div className="info-banner">
          <ShieldCheck size={16} /> Acceso de consulta: puedes revisar precios y
          existencias.
        </div>
      )}
      <section className="panel">
        <div className="tabs">
          {["Todos", "Stock bajo", "Por vencer"].map((t) => (
            <button
              key={t}
              className={filter === t ? "active" : ""}
              onClick={() => {
                setFilter(t);
                setPage(1);
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="table-toolbar">
          <Searchbox
            value={q}
            onChange={(v) => {
              setQ(v);
              setPage(1);
            }}
          />
          <StyledSelect
            aria-label="Categoría de productos"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          >
            <option value="Todas">Todas las categorías</option>
            {[...new Set(ps.map((p) => p.category))].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </StyledSelect>
          <StyledSelect
            aria-label="Ordenar productos"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="name">Nombre A–Z</option>
            <option value="stock">Menor stock</option>
          </StyledSelect>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Precio de venta</th>
                <th>Stock</th>
                <th>Vencimiento</th>
                <th>Estado</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.slice((page - 1) * 8, page * 8).map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="product-cell">
                      <span className="product-emoji">{p.emoji}</span>
                      <div>
                        <strong>{p.name}</strong>
                        <small>
                          {p.unit} · {p.code}
                        </small>
                      </div>
                    </div>
                  </td>
                  <td>{p.category}</td>
                  <td className="strong">{money(p.price)}</td>
                  <td>
                    <strong>{p.stock}</strong> <small>un.</small>
                  </td>
                  <td>{p.expiry.split("-").reverse().join("/")}</td>
                  <td>
                    <Tag tone={p.stock < p.min ? "amber" : "green"}>
                      {p.stock < p.min ? "Stock bajo" : "Disponible"}
                    </Tag>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => open(p, "detalle")}
                    >
                      Ver detalle <ChevronRight size={14} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && <Empty />}
        </div>
        <div className="table-bottom">
          <span>
            {filtered.length} productos · Página {page} de{" "}
            {Math.max(1, Math.ceil(filtered.length / 8))}
          </span>
          <div>
            <Button
              size="sm"
              variant="outline"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Anterior
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={page * 8 >= filtered.length}
              onClick={() => setPage(page + 1)}
            >
              Siguiente
            </Button>
          </div>
        </div>
      </section>
      <Modal
        title={
          mode === "nuevo"
            ? "Agregar producto"
            : mode === "detalle"
              ? "Detalle del producto"
              : (
                  {
                    conteo: "Comparar existencias",
                    merma: "Registrar pérdida de producto",
                    transferencia: "Trasladar a otra sucursal",
                    ajuste: "Corregir existencias",
                  } as Record<string, string>
                )[mode] || "Registrar movimiento"
        }
        open={!!mode}
        onClose={() => setMode("")}
      >
        {mode === "detalle" && selected ? (
          <>
            <div className="product-detail">
              <span>{selected.emoji}</span>
              <h2>{selected.name}</h2>
              <p>
                {selected.category} · {selected.unit}
              </p>
              <strong>{money(selected.price)}</strong>
            </div>
            <div className="detail-grid">
              <span>
                Stock actual
                <strong>
                  {ps.find((p) => p.id === selected.id)?.stock} unidades
                </strong>
              </span>
              <span>
                Stock mínimo<strong>{selected.min} unidades</strong>
              </span>
            </div>
            {can(role, "catalog") && (
              <Button
                variant="outline"
                className="full"
                onClick={() => {
                  setEditProduct(selected);
                  setMode("");
                }}
              >
                Editar producto y precio
              </Button>
            )}
            {can(role, "stock") && (
              <div className="action-grid">
                {["conteo", "merma", "transferencia", "ajuste"].map((m) => (
                  <Button key={m} variant="outline" onClick={() => setMode(m)}>
                    {
                      (
                        {
                          conteo: "Contar existencias",
                          merma: "Registrar pérdida",
                          transferencia: "Trasladar a otra sucursal",
                          ajuste: "Corregir existencias",
                        } as Record<string, string>
                      )[m]
                    }
                  </Button>
                ))}
              </div>
            )}
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const qty = Number(f.get("qty"));
              const reason = String(f.get("reason") || "");
              if (mode === "nuevo") {
                if (!can(role, "catalog")) return;
                const price = Number(f.get("price"));
                if (ps.some((p) => p.code === String(f.get("code")))) {
                  setError("Ese código de barras ya existe.");
                  return;
                }
                if (price <= 0 || qty < 0 || !Number.isInteger(qty)) {
                  setError("Revisa precio y cantidad.");
                  return;
                }
                update((s) => {
                  s.branches[branch].products.push({
                    id: Date.now(),
                    name: String(f.get("name")).trim(),
                    category: String(f.get("category")),
                    price,
                    cost: Number(f.get("cost")),
                    stock: qty,
                    min: Number(f.get("min")),
                    unit: String(f.get("unit")),
                    emoji: "📦",
                    code: String(f.get("code")),
                    expiry: String(f.get("expiry")),
                  });
                }, "Producto agregado al catálogo");
                setMode("");
                return;
              }
              if (!selected || !can(role, "stock")) return;
              if (
                !Number.isInteger(qty) ||
                qty < 0 ||
                ((mode === "merma" || mode === "transferencia") &&
                  (qty === 0 ||
                    qty > (ps.find((p) => p.id === selected.id)?.stock ?? 0)))
              ) {
                setError(
                  "Ingresa una cantidad válida dentro del stock disponible.",
                );
                return;
              }
              if (
                mode === "conteo" &&
                qty === ps.find((p) => p.id === selected.id)?.stock
              ) {
                update(() => {}, "Conteo confirmado sin diferencias");
                setMode("");
                return;
              }
              update((s) => {
                s.requests.unshift({
                  id: Date.now(),
                  branch,
                  title:
                    (
                      {
                        conteo: "Diferencia en conteo",
                        merma: "Pérdida de producto",
                        transferencia: "Traslado entre sucursales",
                        ajuste: "Corrección de existencias",
                      } as Record<string, string>
                    )[mode] +
                    " · " +
                    selected.name,
                  reason,
                  type: mode,
                  productId: selected.id,
                  quantity: qty,
                  status: "Pendiente",
                  by: role,
                });
              }, "Solicitud registrada para revisión del responsable");
              setMode("");
            }}
          >
            {mode === "nuevo" ? (
              <>
                <Field label="Nombre">
                  <input name="name" required maxLength={80} />
                </Field>
                <div className="form-grid">
                  <Field label="Categoría">
                    <StyledSelect name="category">
                      <option>Despensa</option>
                      <option>Lácteos</option>
                      <option>Aseo</option>
                      <option>Bebidas</option>
                    </StyledSelect>
                  </Field>
                  <Field label="Presentación">
                    <input name="unit" required placeholder="1 kg" />
                  </Field>
                  <Field label="Código de barras">
                    <input name="code" required pattern="[0-9]{6,14}" />
                  </Field>
                  <Field label="Precio CLP">
                    <input name="price" type="number" min="1" required />
                  </Field>
                  <Field label="Costo CLP">
                    <input name="cost" type="number" min="0" required />
                  </Field>
                  <Field label="Stock mínimo">
                    <input
                      name="min"
                      type="number"
                      min="0"
                      defaultValue="5"
                      required
                    />
                  </Field>
                  <Field label="Vencimiento">
                    <input
                      name="expiry"
                      type="date"
                      required
                      min="2026-12-11"
                    />
                  </Field>
                </div>
              </>
            ) : (
              <div className="info-banner">
                Los movimientos se envían a aprobación y quedan registrados en
                la bitácora.
              </div>
            )}
            <Field
              label={
                mode === "conteo"
                  ? "Cantidad contada"
                  : mode === "ajuste"
                    ? "Nueva existencia propuesta"
                    : "Cantidad"
              }
            >
              <input
                name="qty"
                type="number"
                min="0"
                step="1"
                required
                defaultValue={mode === "conteo" ? selected?.stock : undefined}
              />
            </Field>
            {mode !== "nuevo" && (
              <Field label="Motivo del movimiento">
                <textarea
                  name="reason"
                  required
                  minLength={5}
                  placeholder={
                    mode === "transferencia"
                      ? "Destino: " +
                        (branch === "Providencia" ? "Ñuñoa" : "Providencia") +
                        ". Describe el motivo."
                      : "Describe la diferencia o el motivo del movimiento."
                  }
                />
              </Field>
            )}
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
            <div className="modal-actions">
              <Button
                type="button"
                variant="outline"
                onClick={() => setMode("")}
              >
                Cancelar
              </Button>
              <Button type="submit">
                {mode === "nuevo" ? "Guardar producto" : "Enviar a aprobación"}
              </Button>
            </div>
          </form>
        )}
      </Modal>
      <ProductEditor
        product={editProduct}
        onClose={() => setEditProduct(null)}
      />
    </>
  );
}
function POS() {
  const { state, role, branch, update, notify } = useApp();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Todos");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [pay, setPay] = useState(false);
  const [method, setMethod] = useState("Efectivo");
  const [received, setReceived] = useState("");
  const [customer, setCustomer] = useState("");
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<Sale | null>(null);
  const [failed, setFailed] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);
  const discountAuthorization = state.requests.find(
    (r) =>
      r.branch === branch &&
      r.by === role &&
      r.type === "descuento" &&
      r.status === "Aprobada",
  );
  const canDiscount = can(role, "approve") || !!discountAuthorization;
  const b = state.branches[branch];
  const creditAuthorization = state.requests.find(
    (r) =>
      r.branch === branch &&
      r.type === "fiado" &&
      r.by === role &&
      r.status === "Aprobada",
  );
  const canCredit = can(role, "credit") || !!creditAuthorization;
  const subtotal = Object.entries(cart).reduce(
    (n, [id, qty]) =>
      n + (b.products.find((p) => p.id === +id)?.price ?? 0) * qty,
    0,
  );
  const total = Math.round(subtotal * (1 - discountPercent / 100));
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const add = (p: Product) => {
    if (!b.open) {
      notify("Abre tu caja antes de comenzar a vender.");
      return;
    }
    if ((cart[p.id] || 0) >= p.stock) {
      notify("No hay más stock disponible de este producto.");
      return;
    }
    setCart({ ...cart, [p.id]: (cart[p.id] || 0) + 1 });
  };
  const complete = () => {
    if (!can(role, "sale") || !b.open) {
      setError("La caja debe estar abierta.");
      return;
    }
    const c = state.customers.find(
      (c) => c.id === +customer && c.branch === branch,
    );
    if (method === "Fiado" && (!c || !canCredit)) {
      setError(
        "Selecciona un cliente y utiliza un rol con autorización de fiado.",
      );
      return;
    }
    const err = validateCheckout(
      b.products,
      cart,
      method,
      Number(received),
      c ? c.limit - c.debt : 0,
      discountPercent,
    );
    if (err) {
      setError(err);
      return;
    }
    if (failed && (method === "Tarjeta" || method === "Mixto")) {
      setError(
        "Pago rechazado (simulado). No se registró la venta. Reintenta o cambia el medio de pago.",
      );
      setFailed(false);
      return;
    }
    if (discountPercent && !canDiscount) {
      setError("El descuento requiere autorización.");
      return;
    }
    const sale: Sale = {
      turnId: b.turnId,
      cashPaid:
        method === "Efectivo"
          ? total
          : method === "Mixto"
            ? Number(received)
            : 0,
      customerId: method === "Fiado" ? c?.id : undefined,
      discount: subtotal - total,
      id: "V-" + Date.now().toString().slice(-6),
      branch,
      cashier: role,
      total,
      method,
      time: new Date().toLocaleTimeString("es-CL", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Santiago",
      }),
      items: Object.entries(cart)
        .filter(([, q]) => q > 0)
        .map(([id, qty]) => ({
          id: +id,
          qty,
          price: b.products.find((p) => p.id === +id)!.price,
        })),
      status: "Completada",
    };
    update((s) => {
      s.sales.unshift(sale);
      if (discountPercent && discountAuthorization)
        s.requests.find((r) => r.id === discountAuthorization.id)!.status =
          "Utilizada";
      if (method === "Fiado" && creditAuthorization) {
        s.requests.find((r) => r.id === creditAuthorization.id)!.status =
          "Utilizada";
      }
      sale.items.forEach((i) => {
        s.branches[branch].products.find((p) => p.id === i.id)!.stock -= i.qty;
      });
      if (method === "Efectivo") s.branches[branch].cash += total;
      if (method === "Tarjeta") s.branches[branch].card += total;
      if (method === "Mixto") {
        s.branches[branch].cash += +received;
        s.branches[branch].card += total - Number(received);
      }
      if (method === "Fiado")
        s.customers.find((x) => x.id === c!.id)!.debt += total;
    }, "Venta registrada · Stock y caja actualizados");
    setPay(false);
    setCart({});
    setDiscountPercent(0);
    setReceipt(sale);
  };
  return (
    <>
      <Heading
        title="Punto de venta"
        description="Una atención cercana. Una venta simple."
      >
        <Tag tone={b.open ? "green" : "amber"}>
          ● Caja 01 · {b.open ? "Abierta" : "Cerrada"}
        </Tag>
        <Button variant="outline" asChild>
          <Link to={"/app/" + role + "/caja"}>
            <Wallet size={16} /> {b.open ? "Ver mi caja" : "Abrir caja"}
          </Link>
        </Button>
      </Heading>
      {!b.open && (
        <div className="info-banner amber">
          <Wallet size={18} /> Antes de tu primera venta, registra el fondo
          inicial y abre caja.
        </div>
      )}
      <div className="pos-layout">
        <section>
          <Searchbox
            value={q}
            onChange={setQ}
            placeholder="Busca un producto o escribe su código de barras"
          />
          <div className="category-chips">
            {["Todos", ...new Set(b.products.map((p) => p.category))].map(
              (c) => (
                <button
                  key={c}
                  className={cat === c ? "active" : ""}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ),
            )}
          </div>
          <div className="product-grid">
            {b.products
              .filter(
                (p) =>
                  (p.name + " " + p.code)
                    .toLowerCase()
                    .includes(q.toLowerCase()) &&
                  (cat === "Todos" || p.category === cat),
              )
              .map((p) => (
                <button
                  className="product-tile"
                  disabled={!b.open || p.stock === 0}
                  onClick={() => add(p)}
                  key={p.id}
                >
                  <span className="tile-stock">{p.stock} disponibles</span>
                  <span className="tile-emoji">{p.emoji}</span>
                  <strong>{p.name}</strong>
                  <small>{p.unit}</small>
                  <div>
                    <b>{money(p.price)}</b>
                    <span className="tile-plus">
                      <Plus size={15} />
                    </span>
                  </div>
                </button>
              ))}
          </div>
          {!b.products.some(
            (p) =>
              (p.name + " " + p.code).toLowerCase().includes(q.toLowerCase()) &&
              (cat === "Todos" || p.category === cat),
          ) && <Empty />}
        </section>
        <aside className="cart panel">
          <div className="panel-heading">
            <div>
              <h2>Venta actual</h2>
              <p>{count} productos · Caja 01</p>
            </div>
            <ShoppingBasket size={20} />
          </div>
          <div className="cart-items">
            {Object.entries(cart)
              .filter(([, qty]) => qty > 0)
              .map(([id, qty]) => {
                const p = b.products.find((p) => p.id === +id)!;
                return (
                  <div className="cart-item" key={id}>
                    <span className="product-emoji">{p.emoji}</span>
                    <div>
                      <strong>{p.name}</strong>
                      <small>
                        {money(p.price)} / {p.unit}
                      </small>
                      <div className="quantity">
                        <button
                          aria-label={"Quitar uno " + p.name}
                          onClick={() => setCart({ ...cart, [id]: qty - 1 })}
                        >
                          <Minus size={12} />
                        </button>
                        <span>{qty}</span>
                        <button
                          aria-label={"Agregar uno " + p.name}
                          onClick={() => add(p)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                    <b>{money(qty * p.price)}</b>
                  </div>
                );
              })}
            {count === 0 && (
              <Empty
                title="Tu próxima venta empieza aquí"
                text="Selecciona un producto para agregarlo a la venta."
              />
            )}
          </div>
          <div className="cart-total">
            <div>
              <span>Subtotal</span>
              <span>{money(total)}</span>
            </div>
            <small>Precios finales con impuestos incluidos</small>
            <div className="total">
              <strong>Total</strong>
              <strong>{money(total)}</strong>
            </div>
            <Button
              disabled={!count || !b.open}
              onClick={() => {
                setPay(true);
                setError("");
                setReceived("");
                setMethod("Efectivo");
              }}
            >
              Cobrar {money(total)} <ArrowRight size={17} />
            </Button>
            <Button
              variant="ghost"
              disabled={!count}
              onClick={() => setCart({})}
            >
              Vaciar venta
            </Button>
          </div>
        </aside>
      </div>
      <Modal
        title="Cobrar venta"
        description="Simulación de pago. No se realizará ningún cobro real."
        open={pay}
        onClose={() => setPay(false)}
      >
        <div className="payment-total">
          <small>Total a pagar</small>
          <strong>{money(total)}</strong>
        </div>
        {canDiscount && (
          <Field label="Descuento autorizado">
            <StyledSelect
              value={discountPercent}
              onChange={(e) => setDiscountPercent(Number(e.target.value))}
            >
              <option value="0">Sin descuento</option>
              <option value="10">10% · Política de demostración</option>
            </StyledSelect>
          </Field>
        )}
        <div className="payment-methods">
          {["Efectivo", "Tarjeta", "Mixto", "Fiado"].map((m) => (
            <button
              className={method === m ? "active" : ""}
              key={m}
              onClick={() => {
                setMethod(m);
                setError("");
              }}
            >
              {m}
            </button>
          ))}
        </div>
        {(method === "Efectivo" || method === "Mixto") && (
          <>
            <Field
              label={
                method === "Mixto"
                  ? "Parte pagada en efectivo (CLP)"
                  : "Efectivo recibido (CLP)"
              }
            >
              <input
                autoFocus
                type="number"
                min="0"
                value={received}
                onChange={(e) => setReceived(e.target.value)}
              />
            </Field>
            <div className="payment-change">
              <span>{method === "Mixto" ? "Saldo en tarjeta" : "Vuelto"}</span>
              <strong>
                {money(
                  method === "Mixto"
                    ? Math.max(0, total - Number(received))
                    : Math.max(0, Number(received) - total),
                )}
              </strong>
            </div>
          </>
        )}
        {(method === "Tarjeta" || method === "Mixto") && (
          <label className="checkbox-line">
            <input
              type="checkbox"
              checked={failed}
              onChange={(e) => setFailed(e.target.checked)}
            />{" "}
            Simular un pago rechazado
          </label>
        )}
        {method === "Fiado" && (
          <>
            <Field label="Cliente">
              <StyledSelect
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
              >
                <option value="">Seleccionar cliente</option>
                {state.customers
                  .filter((c) => c.branch === branch)
                  .map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.name} · Disponible {money(c.limit - c.debt)}
                    </option>
                  ))}
              </StyledSelect>
            </Field>
            {!canCredit && (
              <div className="info-banner amber">
                Tu rol requiere una aprobación del supervisor. Guarda una
                solicitud en Autorizaciones, cambia al supervisor para aprobarla
                y vuelve a tu rol. La autorización sirve para una venta dentro
                del límite del cliente.
              </div>
            )}
          </>
        )}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <Button
          className="full"
          disabled={method === "Fiado" && !canCredit}
          onClick={complete}
        >
          Confirmar pago simulado
        </Button>
      </Modal>
      <Modal
        title="¡Venta completada!"
        open={!!receipt}
        onClose={() => setReceipt(null)}
      >
        {receipt && (
          <>
            <div className="receipt">
              <div className="success-circle">
                <Check />
              </div>
              <h2>{money(receipt.total)}</h2>
              <p>
                {receipt.id} · {receipt.method}
              </p>
              <p>
                {state.business} · {branch}
              </p>
              {receipt.items.map((i) => (
                <div key={i.id}>
                  <span>
                    {b.products.find((p) => p.id === i.id)?.name} × {i.qty}
                  </span>
                  <b>{money(i.price * i.qty)}</b>
                </div>
              ))}
              <hr />
              {(receipt.discount ?? 0) > 0 && (
                <p>Descuento aplicado: -{money(receipt.discount!)}</p>
              )}
              <small>COMPROBANTE SIMULADO · SIN VALIDEZ TRIBUTARIA</small>
              <p>{state.settings.receipt}</p>
            </div>
            <Button className="full" onClick={() => setReceipt(null)}>
              Nueva venta <ArrowRight size={16} />
            </Button>
          </>
        )}
      </Modal>
    </>
  );
}

function Cash() {
  const { state, role, branch, update } = useApp();
  const [modal, setModal] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const b = state.branches[branch];
  const expected = b.fund + b.cash;
  return (
    <>
      <Heading
        title={role === "supervisor" ? "Supervisión de cajas" : "Caja y turnos"}
        description="Abre tu jornada con claridad. Ciérrala con las cuentas en orden."
      >
        <Tag tone={b.open ? "green" : "amber"}>
          {b.open ? "Turno en curso" : "Sin turno activo"}
        </Tag>
      </Heading>
      <div className="metrics">
        <Metric
          title="Fondo inicial"
          value={money(b.fund)}
          detail={"Caja 01 · " + branch}
          icon={<Wallet />}
        />
        <Metric
          title="Ventas en efectivo"
          value={money(b.cash)}
          detail="Del turno de demostración"
          icon={<ReceiptText />}
        />
        <Metric
          title="Ventas con tarjeta"
          value={money(b.card)}
          detail="Pagos simulados confirmados"
          icon={<ReceiptText />}
        />
        <Metric
          title="Efectivo esperado"
          value={money(expected)}
          detail="Fondo + ventas + movimientos"
          icon={<Wallet />}
        />
      </div>
      <div className="dashboard-grid">
        <section className="panel cash-panel">
          <span className="icon-square">
            <Wallet />
          </span>
          <h2>Caja 01</h2>
          <p>
            {branch} · {roles.find((r) => r.id === role)?.person}
          </p>
          <Tag tone={b.open ? "green" : "amber"}>
            ● {b.open ? "Abierta para operar" : "Caja cerrada"}
          </Tag>
          <div className="action-grid">
            <Button
              onClick={() => {
                setModal(b.open ? "cierre" : "apertura");
                setAmount("");
                setError("");
              }}
            >
              {b.open ? "Contar y cerrar caja" : "Abrir caja"}
            </Button>
            {b.open && (
              <Button
                variant="outline"
                onClick={() => {
                  setModal("movimiento");
                  setAmount("");
                  setError("");
                }}
              >
                Entrada o retiro de efectivo
              </Button>
            )}
          </div>
          {b.counted !== null && (
            <div className="info-banner">
              Último arqueo: {money(b.counted)} · Diferencia:{" "}
              {money(b.counted - expected)}
            </div>
          )}
        </section>
        <section className="panel">
          <div className="panel-heading">
            <h2>Movimientos del turno</h2>
            <Tag>{b.movements.length}</Tag>
          </div>
          {b.movements.length ? (
            b.movements.map((m, i) => (
              <div className="activity-row" key={i}>
                <span className="status-dot" />
                {m}
              </div>
            ))
          ) : (
            <Empty
              title="Todo listo para comenzar"
              text="Las aperturas, movimientos y cierres aparecerán aquí."
            />
          )}
        </section>
      </div>
      <Modal
        title={
          modal === "apertura"
            ? "Abrir caja"
            : modal === "cierre"
              ? "Arqueo y cierre"
              : "Movimiento de efectivo"
        }
        open={!!modal}
        onClose={() => setModal("")}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const n = Number(amount);
            const f = new FormData(e.currentTarget);
            if (!Number.isInteger(n) || n < 0) {
              setError("Ingresa un monto entero válido.");
              return;
            }
            if (modal === "movimiento" && role === "cashier") {
              update((s) => {
                s.requests.unshift({
                  id: Date.now(),
                  branch,
                  title: "Movimiento de caja",
                  reason: String(f.get("reason")),
                  type: String(f.get("direction")),
                  quantity: n,
                  status: "Pendiente",
                  by: role,
                });
              }, "Movimiento enviado a autorización");
              setModal("");
              return;
            }
            if (
              modal === "movimiento" &&
              f.get("direction") === "retiro" &&
              n > expected
            ) {
              setError("El retiro supera el efectivo disponible.");
              return;
            }
            if (
              modal === "cierre" &&
              n !== expected &&
              String(f.get("reason") || "").trim().length < 5
            ) {
              setError("Explica el descuadre antes de cerrar.");
              return;
            }
            update(
              (s) => {
                const c = s.branches[branch];
                if (modal === "apertura") {
                  c.open = true;
                  c.turnId = Date.now();
                  c.fund = n;
                  c.cash = 0;
                  c.card = 0;
                  c.counted = null;
                  c.movements = ["Apertura con fondo de " + money(n)];
                } else if (modal === "cierre") {
                  c.open = false;
                  c.counted = n;
                  c.movements.unshift(
                    "Cierre: " +
                      money(n) +
                      " · Diferencia " +
                      money(n - expected),
                  );
                  if (n !== expected)
                    s.requests.unshift({
                      id: Date.now(),
                      branch,
                      title: "Descuadre de caja",
                      reason: String(f.get("reason")),
                      type: "incidencia",
                      quantity: n - expected,
                      status: "Pendiente",
                      by: role,
                    });
                } else {
                  c.cash += f.get("direction") === "retiro" ? -n : n;
                  c.movements.unshift(
                    String(f.get("direction")) +
                      " de " +
                      money(n) +
                      " · " +
                      f.get("reason"),
                  );
                }
              },
              modal === "cierre"
                ? "Caja cerrada y arqueo registrado"
                : modal === "apertura"
                  ? "Caja abierta. Ya puedes vender."
                  : "Movimiento registrado",
            );
            setModal("");
          }}
        >
          {modal === "movimiento" && (
            <Field label="Tipo de movimiento">
              <StyledSelect name="direction">
                <option value="ingreso">Ingreso</option>
                <option value="retiro">Retiro</option>
              </StyledSelect>
            </Field>
          )}
          <Field
            label={
              modal === "apertura"
                ? "Fondo inicial (CLP)"
                : modal === "cierre"
                  ? "Efectivo contado (CLP)"
                  : "Monto (CLP)"
            }
          >
            <input
              autoFocus
              type="number"
              min="0"
              step="1"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </Field>
          {modal === "cierre" && (
            <div className="detail-grid">
              <span>
                Efectivo esperado<strong>{money(expected)}</strong>
              </span>
              <span>
                Diferencia<strong>{money(Number(amount) - expected)}</strong>
              </span>
            </div>
          )}
          {modal !== "apertura" && (
            <Field label="Motivo u observación">
              <textarea
                name="reason"
                required={modal === "movimiento" || Number(amount) !== expected}
                minLength={5}
              />
            </Field>
          )}
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <div className="modal-actions">
            <Button
              type="button"
              variant="outline"
              onClick={() => setModal("")}
            >
              Cancelar
            </Button>
            <Button type="submit">
              {modal === "cierre"
                ? "Confirmar cierre"
                : modal === "apertura"
                  ? "Confirmar apertura"
                  : role === "cashier"
                    ? "Solicitar autorización"
                    : "Guardar movimiento"}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
function Sales() {
  const { state, role, branch, update } = useApp();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState<Sale | null>(null);
  const [request, setRequest] = useState(false);
  const sales = state.sales.filter(
    (s) =>
      s.branch === branch &&
      (role !== "cashier" || s.cashier === role) &&
      s.id.toLowerCase().includes(q.toLowerCase()) &&
      (filter === "Todos" || s.method === filter),
  );
  return (
    <>
      <Heading
        title={role === "cashier" ? "Mis ventas" : "Historial de ventas"}
        description="Cada transacción, con su detalle y su responsable."
      >
        <Button
          variant="outline"
          onClick={() =>
            download("ventas-demo.csv", [
              ["Venta", "Hora", "Total CLP", "Medio", "Estado"],
              ...sales.map((s) => [s.id, s.time, s.total, s.method, s.status]),
            ])
          }
        >
          <ArrowDownToLine size={16} /> Exportar
        </Button>
      </Heading>
      <section className="panel">
        <div className="table-toolbar">
          <Searchbox
            value={q}
            onChange={setQ}
            placeholder="Buscar número de venta…"
          />
          <StyledSelect
            aria-label="Medio de pago"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {["Todos", "Efectivo", "Tarjeta", "Fiado", "Mixto"].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </StyledSelect>
        </div>
        <SaleTable sales={sales} onSelect={setSelected} />
      </section>
      <Modal
        title={"Detalle de venta " + (selected?.id || "")}
        open={!!selected}
        onClose={() => {
          setSelected(null);
          setRequest(false);
        }}
      >
        {selected && (
          <>
            <div className="payment-total">
              <small>
                {selected.method} · {selected.time}
              </small>
              <strong>{money(selected.total)}</strong>
              <Tag tone="green">{selected.status}</Tag>
            </div>
            {selected.items.length ? (
              selected.items.map((i) => (
                <div className="activity-row" key={i.id}>
                  {
                    state.branches[branch].products.find((p) => p.id === i.id)
                      ?.name
                  }{" "}
                  × {i.qty}
                  <strong>{money(i.qty * i.price)}</strong>
                </div>
              ))
            ) : (
              <p className="muted">
                Venta histórica de ejemplo sin desglose de productos.
              </p>
            )}
            <p className="muted">
              Comprobante simulado. Sin validez tributaria.
            </p>
            {!request ? (
              <Button variant="outline" onClick={() => setRequest(true)}>
                Solicitar devolución o anulación
              </Button>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  update((s) => {
                    s.requests.unshift({
                      id: Date.now(),
                      branch,
                      title: String(f.get("type")) + " · " + selected.id,
                      reason: String(f.get("reason")),
                      type: "venta:" + selected.id,
                      status: "Pendiente",
                      by: role,
                    });
                  }, "Incidencia enviada para revisión");
                  setSelected(null);
                  setRequest(false);
                }}
              >
                <Field label="Tipo">
                  <StyledSelect name="type">
                    <option>Devolución</option>
                    <option>Anulación</option>
                  </StyledSelect>
                </Field>
                <Field label="Motivo">
                  <textarea name="reason" minLength={5} required />
                </Field>
                <Button>Enviar solicitud</Button>
              </form>
            )}
          </>
        )}
      </Modal>
    </>
  );
}
function Approvals() {
  const { state, role, branch, update } = useApp();
  const [create, setCreate] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [error, setError] = useState("");
  const list = state.requests.filter(
    (r) => r.branch === branch && (can(role, "approve") || r.by === role),
  );
  const current = state.requests.find((r) => r.id === selected);
  const allowed = (type: string) =>
    can(role, "approve") &&
    (role !== "supervisor" ||
      ["incidencia", "descuento", "fiado", "ingreso", "retiro"].includes(
        type,
      ) ||
      (role === "supervisor" && type.startsWith("venta:")));
  return (
    <>
      <Heading
        title={
          can(role, "approve")
            ? "Autorizaciones e incidencias"
            : "Mis solicitudes"
        }
        description="Las excepciones se resuelven con contexto y quedan registradas."
      >
        <Button onClick={() => setCreate(true)}>
          <Plus size={16} /> Nueva solicitud
        </Button>
      </Heading>
      <section className="panel">
        <div className="panel-heading">
          <h2>Bandeja de solicitudes</h2>
          <Tag tone="amber">
            {list.filter((r) => r.status === "Pendiente").length} pendientes
          </Tag>
        </div>
        {!list.length ? (
          <Empty
            title="Sin solicitudes pendientes"
            text="Aquí aparecerán descuentos, diferencias de stock e incidencias de caja."
          />
        ) : (
          list.map((r) => (
            <div className="request-row" key={r.id}>
              <span className="icon-square">
                <ShieldCheck size={19} />
              </span>
              <div>
                <strong>{r.title}</strong>
                <p>{r.reason}</p>
                <small>
                  {roles.find((x) => x.id === r.by)?.short} · {r.branch}
                </small>
              </div>
              <Tag
                tone={
                  r.status === "Pendiente"
                    ? "amber"
                    : r.status === "Aprobada"
                      ? "green"
                      : ""
                }
              >
                {r.status}
              </Tag>
              {r.status === "Pendiente" && allowed(r.type) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelected(r.id);
                    setError("");
                  }}
                >
                  Revisar
                </Button>
              )}
            </div>
          ))
        )}
      </section>
      <Modal
        title="Solicitar autorización"
        open={create}
        onClose={() => setCreate(false)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            update((s) => {
              s.requests.unshift({
                id: Date.now(),
                branch,
                title: String(f.get("title")),
                reason: String(f.get("reason")),
                type: String(f.get("type")),
                status: "Pendiente",
                by: role,
              });
            }, "Solicitud enviada");
            setCreate(false);
          }}
        >
          <Field label="Tipo">
            <StyledSelect name="type">
              <option value="incidencia">Informar un problema</option>
              <option value="descuento">Descuento del 10%</option>
              <option value="fiado">Fiado</option>
            </StyledSelect>
          </Field>
          <Field label="Título">
            <input name="title" required minLength={4} />
          </Field>
          <Field label="Justificación">
            <textarea name="reason" required minLength={5} />
          </Field>
          <Button className="full">Enviar solicitud</Button>
        </form>
      </Modal>
      <Modal
        title="Resolver solicitud"
        open={!!current}
        onClose={() => setSelected(null)}
      >
        {current && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const approve = f.get("decision") === "Aprobar";
              if (!allowed(current.type)) return;
              if (approve && current.type.startsWith("venta:")) {
                const sale = state.sales.find(
                  (x) => x.id === current.type.split(":")[1],
                );
                const b = state.branches[branch];
                if (
                  !sale ||
                  sale.status !== "Completada" ||
                  !sale.items.length ||
                  !b.open ||
                  sale.turnId !== b.turnId
                ) {
                  setError(
                    "Solo puedes devolver una venta de demostración completada del turno actualmente abierto.",
                  );
                  return;
                }
                if ((sale.cashPaid ?? 0) > b.fund + b.cash) {
                  setError(
                    "La caja no tiene efectivo suficiente para la devolución.",
                  );
                  return;
                }
                if (
                  sale.customerId &&
                  (state.customers.find((c) => c.id === sale.customerId)
                    ?.debt ?? 0) < sale.total
                ) {
                  setError(
                    "El cliente ya abonó parte de esta deuda. Requiere conciliación manual.",
                  );
                  return;
                }
              }
              if (
                approve &&
                ["ingreso", "retiro"].includes(current.type) &&
                !state.branches[branch].open
              ) {
                setError("Abre la caja antes de autorizar un movimiento.");
                return;
              }

              const p = state.branches[branch].products.find(
                (p) => p.id === current.productId,
              );
              if (
                approve &&
                p &&
                ["merma", "transferencia"].includes(current.type) &&
                (current.quantity ?? 0) > p.stock
              ) {
                setError(
                  "El stock cambió. La cantidad solicitada ya no está disponible.",
                );
                return;
              }
              if (
                approve &&
                current.type === "retiro" &&
                (current.quantity ?? 0) >
                  state.branches[branch].fund + state.branches[branch].cash
              ) {
                setError("No hay efectivo suficiente para ese retiro.");
                return;
              }
              update(
                (s) => {
                  const r = s.requests.find((x) => x.id === current.id)!;
                  r.status = approve ? "Aprobada" : "Rechazada";
                  r.reason += " · Resolución: " + f.get("reason");
                  if (!approve) return;
                  const b = s.branches[branch];
                  const product = b.products.find((x) => x.id === r.productId);
                  if (product && r.quantity !== undefined) {
                    if (r.type === "conteo" || r.type === "ajuste")
                      product.stock = r.quantity;
                    if (r.type === "merma") product.stock -= r.quantity;
                    if (r.type === "transferencia") {
                      const destination =
                        branch === "Providencia" ? "Ñuñoa" : "Providencia";
                      let dest = s.branches[destination].products.find(
                        (x) => x.id === product.id,
                      );
                      if (!dest) {
                        dest = { ...product, stock: 0 };
                        s.branches[destination].products.push(dest);
                      }
                      product.stock -= r.quantity;
                      dest.stock += r.quantity;
                    }
                  }
                  if (r.type === "reposicion" && r.productId && r.quantity) {
                    s.purchases.unshift({
                      id: Date.now(),
                      branch,
                      supplier: r.supplier || "Proveedor por confirmar",
                      productId: r.productId,
                      qty: r.quantity,
                      received: 0,
                      status: "Por recibir",
                    });
                  }
                  if (r.type === "ingreso" || r.type === "retiro") {
                    b.cash +=
                      (r.quantity ?? 0) * (r.type === "retiro" ? -1 : 1);
                    b.movements.unshift(
                      r.type + " autorizado: " + money(r.quantity ?? 0),
                    );
                  }
                  if (r.type.startsWith("venta:")) {
                    const sale = s.sales.find(
                      (x) => x.id === r.type.split(":")[1],
                    );
                    if (sale) {
                      sale.status = "Devuelta";
                      sale.items.forEach((i) => {
                        const p = b.products.find((p) => p.id === i.id);
                        if (p) p.stock += i.qty;
                      });
                      b.cash -= sale.cashPaid ?? 0;
                      if (sale.method === "Tarjeta" || sale.method === "Mixto")
                        b.card -= sale.total - (sale.cashPaid ?? 0);
                      if (sale.customerId) {
                        const customer = s.customers.find(
                          (c) => c.id === sale.customerId,
                        );
                        if (customer) customer.debt -= sale.total;
                      }
                      b.movements.unshift(
                        "Devolución " + sale.id + " · " + money(sale.total),
                      );
                    }
                  }
                },
                approve
                  ? "Solicitud aprobada y registrada"
                  : "Solicitud rechazada con justificación",
              );
              setSelected(null);
            }}
          >
            <h3>{current.title}</h3>
            <p>{current.reason}</p>
            <div className="info-banner">
              Las devoluciones del turno abierto revierten stock y medios de
              pago. Los descuentos (10%) y fiados habilitan una sola venta para
              el solicitante. Toda resolución queda registrada.
            </div>
            <Field label="Decisión">
              <StyledSelect name="decision">
                <option>Aprobar</option>
                <option>Rechazar</option>
              </StyledSelect>
            </Field>
            <Field label="Justificación de la decisión">
              <textarea name="reason" required minLength={5} />
            </Field>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            <Button className="full">Guardar decisión</Button>
          </form>
        )}
      </Modal>
    </>
  );
}
function Customers() {
  const { state, role, branch, update } = useApp();
  const [q, setQ] = useState("");
  const [modal, setModal] = useState<number | null>(null);
  const [error, setError] = useState("");
  const cs = state.customers.filter(
    (c) =>
      c.branch === branch && c.name.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <Heading
        title="Clientes y fiados"
        description="La confianza del barrio, con cuentas claras."
      >
        {can(role, "customer") && (
          <Button
            onClick={() => {
              setModal(0);
              setError("");
            }}
          >
            <Plus size={16} /> Nuevo cliente
          </Button>
        )}
      </Heading>
      <div className="info-banner">
        <Users size={18} />{" "}
        {can(role, "credit")
          ? "Puedes gestionar fiados dentro del límite de cada cliente."
          : "Puedes consultar saldos y registrar abonos autorizados; los fiados requieren al supervisor."}
      </div>
      <section className="panel">
        <div className="table-toolbar">
          <Searchbox value={q} onChange={setQ} placeholder="Buscar cliente…" />
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Saldo pendiente</th>
                <th>Límite de fiado</th>
                <th>Disponible</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {cs.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="product-cell">
                      <span className="avatar">
                        {c.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                      <strong>{c.name}</strong>
                    </div>
                  </td>
                  <td className="strong">{money(c.debt)}</td>
                  <td>{money(c.limit)}</td>
                  <td>
                    <Tag tone="green">{money(c.limit - c.debt)}</Tag>
                  </td>
                  <td>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!c.debt}
                      onClick={() => {
                        setModal(c.id);
                        setError("");
                      }}
                    >
                      Registrar abono
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!cs.length && <Empty />}
        </div>
      </section>
      <Modal
        title={modal === 0 ? "Nuevo cliente" : "Registrar abono"}
        open={modal !== null}
        onClose={() => setModal(null)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const n = Number(f.get("amount"));
            if (!Number.isInteger(n) || n < 0) {
              setError("Ingresa un monto válido.");
              return;
            }
            if (modal === 0) {
              if (!can(role, "customer")) return;
              update((s) => {
                s.customers.push({
                  id: Date.now(),
                  name: String(f.get("name")),
                  debt: 0,
                  limit: n,
                  branch,
                });
              }, "Cliente agregado");
            } else {
              const c = state.customers.find((c) => c.id === modal)!;
              if (n <= 0 || n > c.debt) {
                setError(
                  "El abono debe ser mayor a cero y no superar la deuda.",
                );
                return;
              }
              if (!state.branches[branch].open) {
                setError(
                  "Abre caja para registrar el ingreso de efectivo del abono.",
                );
                return;
              }
              update((s) => {
                s.customers.find((c) => c.id === modal)!.debt -= n;
                s.branches[branch].cash += n;
                s.branches[branch].movements.unshift(
                  "Abono de " + c.name + ": " + money(n),
                );
              }, "Abono registrado en cliente y caja");
            }
            setModal(null);
          }}
        >
          {modal === 0 && (
            <Field label="Nombre">
              <input name="name" required minLength={3} />
            </Field>
          )}
          <Field
            label={
              modal === 0
                ? "Límite de fiado (CLP)"
                : "Monto del abono en efectivo (CLP)"
            }
          >
            <input
              name="amount"
              type="number"
              min={modal === 0 ? 0 : 1}
              required
            />
          </Field>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <Button className="full">Guardar</Button>
        </form>
      </Modal>
    </>
  );
}
function Purchases() {
  const { state, role, branch, update } = useApp();
  const [modal, setModal] = useState<number | null>(null);
  const [tab, setTab] = useState("Pedidos");
  const [error, setError] = useState("");
  const orders = state.purchases.filter((p) => p.branch === branch);
  return (
    <>
      <Heading
        title="Compras y proveedores"
        description="Una reposición a tiempo mantiene tu negocio en movimiento."
      >
        <Button
          onClick={() => {
            setModal(0);
            setError("");
          }}
        >
          <Plus size={16} />{" "}
          {can(role, "purchase") ? "Crear pedido" : "Solicitar reposición"}
        </Button>
      </Heading>
      <section className="panel">
        <div className="tabs">
          {["Pedidos", "Proveedores"].map((t) => (
            <button
              key={t}
              className={tab === t ? "active" : ""}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        {tab === "Proveedores" ? (
          [
            "Distribuidora Colun",
            "Comercial Abarrotes Sur",
            "Distribuidora CCU",
          ].map((n, i) => (
            <div className="request-row" key={n}>
              <span className="icon-square">
                <Truck />
              </span>
              <div>
                <strong>{n}</strong>
                <p>
                  {
                    [
                      "Lácteos · Entregas martes y viernes",
                      "Despensa · Entregas lunes",
                      "Bebidas · Entregas miércoles",
                    ][i]
                  }
                </p>
                <small>Contacto de ejemplo · Sin envío de comunicaciones</small>
              </div>
              <Tag tone="green">Activo</Tag>
            </div>
          ))
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Pedido</th>
                  <th>Proveedor</th>
                  <th>Producto</th>
                  <th>Solicitado / recibido</th>
                  <th>Estado</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="strong">OC-{o.id}</td>
                    <td>{o.supplier}</td>
                    <td>
                      {
                        state.branches[branch].products.find(
                          (p) => p.id === o.productId,
                        )?.name
                      }
                    </td>
                    <td>
                      {o.qty} / {o.received} un.
                    </td>
                    <td>
                      <Tag tone={o.status === "Recibido" ? "green" : "amber"}>
                        {o.status}
                      </Tag>
                    </td>
                    <td>
                      {can(role, "receive") && (
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={o.status === "Recibido"}
                          onClick={() => {
                            setModal(o.id);
                            setError("");
                          }}
                        >
                          Registrar recepción
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!orders.length && (
              <Empty
                title="No hay pedidos"
                text="Crea un pedido o propone una reposición."
              />
            )}
          </div>
        )}
      </section>
      <Modal
        title={
          modal === 0
            ? can(role, "purchase")
              ? "Crear pedido a proveedor"
              : "Solicitar reposición"
            : "Registrar productos recibidos"
        }
        open={modal !== null}
        onClose={() => setModal(null)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const qty = Number(f.get("qty"));
            if (!Number.isInteger(qty) || qty <= 0) {
              setError("La cantidad debe ser un entero positivo.");
              return;
            }
            if (modal === 0) {
              if (can(role, "purchase"))
                update((s) => {
                  s.purchases.unshift({
                    id: Date.now(),
                    branch,
                    supplier: String(f.get("supplier")),
                    productId: Number(f.get("product")),
                    qty,
                    received: 0,
                    status: "Por recibir",
                  });
                }, "Pedido creado");
              else
                update((s) => {
                  s.requests.unshift({
                    id: Date.now(),
                    branch,
                    title: "Reposición de " + qty + " unidades",
                    reason:
                      String(f.get("supplier")) +
                      " · " +
                      state.branches[branch].products.find(
                        (p) => p.id === Number(f.get("product")),
                      )?.name,
                    type: "reposicion",
                    productId: Number(f.get("product")),
                    quantity: qty,
                    supplier: String(f.get("supplier")),
                    status: "Pendiente",
                    by: role,
                  });
                }, "Propuesta enviada al administrador");
            } else {
              const order = orders.find((o) => o.id === modal)!;
              if (qty > order.qty - order.received) {
                setError(
                  "La recepción excede lo pendiente. Registra la diferencia en Autorizaciones.",
                );
                return;
              }
              update((s) => {
                const o = s.purchases.find((o) => o.id === modal)!;
                o.received += qty;
                o.status = o.received === o.qty ? "Recibido" : "Parcial";
                const p = s.branches[branch].products.find(
                  (p) => p.id === o.productId,
                )!;
                p.stock += qty;
                p.expiry =
                  p.stock === qty
                    ? String(f.get("expiry"))
                    : [p.expiry, String(f.get("expiry"))].sort()[0];
                s.audit.unshift(
                  "Lote " +
                    f.get("lot") +
                    " · Recepción OC-" +
                    o.id +
                    " · " +
                    qty +
                    " unidades",
                );
              }, "Recepción registrada. Stock actualizado.");
            }
            setModal(null);
          }}
        >
          {modal === 0 ? (
            <>
              <Field label="Proveedor">
                <StyledSelect name="supplier">
                  <option>Distribuidora Colun</option>
                  <option>Comercial Abarrotes Sur</option>
                  <option>Distribuidora CCU</option>
                </StyledSelect>
              </Field>
              <Field label="Producto">
                <StyledSelect name="product">
                  {state.branches[branch].products.map((p) => (
                    <option value={p.id} key={p.id}>
                      {p.name}
                    </option>
                  ))}
                </StyledSelect>
              </Field>
            </>
          ) : (
            <>
              <Field label="Lote recibido">
                <input name="lot" required placeholder="Ej. COL-1212" />
              </Field>
              <Field label="Fecha de vencimiento">
                <input name="expiry" type="date" min="2026-12-11" required />
              </Field>
            </>
          )}
          <Field
            label={
              modal === 0
                ? "Unidades solicitadas"
                : "Unidades recibidas en esta entrega"
            }
          >
            <input type="number" name="qty" min="1" step="1" required />
          </Field>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <Button className="full">
            {modal === 0
              ? can(role, "purchase")
                ? "Crear pedido"
                : "Enviar solicitud de reposición"
              : "Registrar recepción"}
          </Button>
        </form>
      </Modal>
    </>
  );
}
function Calendar() {
  const { state, role, branch, update } = useApp();
  const [modal, setModal] = useState(false);
  const [day, setDay] = useState(0);
  return (
    <>
      <Heading
        title="Calendario"
        description="Anticípate a las entregas, vencimientos y tareas de tu negocio."
      >
        {can(role, "event") && (
          <Button onClick={() => setModal(true)}>
            <Plus size={16} /> Nueva actividad
          </Button>
        )}
      </Heading>
      <div className="calendar-layout">
        <section className="panel">
          <div className="panel-heading">
            <h2>Diciembre 2026</h2>
            <Button variant="ghost" size="sm" onClick={() => setDay(0)}>
              Ver todo el mes
            </Button>
          </div>
          <div className="calendar-grid">
            {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
              <strong key={d}>{d}</strong>
            ))}
            <span />
            {Array.from({ length: 31 }, (_, i) => i + 1).map((n) => (
              <button
                className={
                  (day === n ? "selected " : "") + (n === 11 ? "today" : "")
                }
                key={n}
                onClick={() => setDay(n)}
              >
                <span>{n}</span>
                {state.events
                  .filter(
                    (e) =>
                      e.branch === branch &&
                      e.date === "2026-12-" + String(n).padStart(2, "0"),
                  )
                  .map((e) => (
                    <i key={e.id} title={e.title} />
                  ))}
              </button>
            ))}
          </div>
        </section>
        <section className="panel">
          <div className="panel-heading">
            <h2>{day ? day + " de diciembre" : "Próximas actividades"}</h2>
          </div>
          {state.events
            .filter(
              (e) =>
                e.branch === branch &&
                (!day || e.date === "2026-12-" + String(day).padStart(2, "0")),
            )
            .map((e) => (
              <div className="calendar-event" key={e.id}>
                <span>
                  {e.date.slice(8)}
                  <small>DIC</small>
                </span>
                <div>
                  <Tag tone={e.type === "Vencimiento" ? "amber" : "green"}>
                    {e.type}
                  </Tag>
                  <h3>{e.title}</h3>
                  <small>{branch}</small>
                </div>
              </div>
            ))}
          {!state.events.some(
            (e) =>
              e.branch === branch &&
              (!day || e.date === "2026-12-" + String(day).padStart(2, "0")),
          ) && (
            <Empty
              title="Día despejado"
              text="No hay actividades programadas para esta fecha."
            />
          )}
        </section>
      </div>
      <Modal
        title="Programar actividad"
        open={modal}
        onClose={() => setModal(false)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!can(role, "event")) return;
            const f = new FormData(e.currentTarget);
            update((s) => {
              s.events.push({
                id: Date.now(),
                branch,
                title: String(f.get("title")),
                date: String(f.get("date")),
                type: String(f.get("type")),
              });
            }, "Actividad programada");
            setModal(false);
          }}
        >
          <Field label="Actividad">
            <input name="title" required />
          </Field>
          <div className="form-grid">
            <Field label="Fecha">
              <input
                name="date"
                type="date"
                min="2026-12-11"
                max="2026-12-31"
                required
              />
            </Field>
            <Field label="Tipo">
              <StyledSelect name="type">
                <option>Tarea</option>
                <option>Entrega</option>
                <option>Vencimiento</option>
                {role !== "inventory" && <option>Promoción</option>}
              </StyledSelect>
            </Field>
          </div>
          <Button className="full">Guardar actividad</Button>
        </form>
      </Modal>
    </>
  );
}
function Reports() {
  const { state, role, branch } = useApp();
  const [period, setPeriod] = useState("Hoy");
  const inventory = role === "inventory";
  const sales = state.sales.filter(
    (s) => s.branch === branch && (role !== "cashier" || s.cashier === role),
  );
  const completed = sales.filter((s) => s.status === "Completada");
  const products = state.branches[branch].products;
  return (
    <>
      <Heading
        title={inventory ? "Reportes de inventario" : "Reportes y estadísticas"}
        description={
          role === "cashier"
            ? "Solo las ventas de tu turno y usuario."
            : "Información para tomar mejores decisiones en " + branch + "."
        }
      >
        <StyledSelect
          aria-label="Período del reporte"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>Hoy</option>
          <option>Semana de ejemplo</option>
        </StyledSelect>
        <Button
          variant="outline"
          onClick={() =>
            download(
              "reporte-demo.csv",
              inventory
                ? [
                    ["Producto", "Stock", "Mínimo"],
                    ...products.map((p) => [p.name, p.stock, p.min]),
                  ]
                : [
                    ["Venta", "Total", "Medio"],
                    ...sales.map((s) => [s.id, s.total, s.method]),
                  ],
            )
          }
        >
          <ArrowDownToLine size={16} /> Exportar datos locales
        </Button>
      </Heading>
      <div className="info-banner">
        Ámbito: {branch} ·{" "}
        {inventory
          ? "Stock y logística"
          : role === "cashier"
            ? "Ventas propias"
            : "Ventas de la sucursal"}{" "}
        · {period}. La serie horaria es ilustrativa; las tablas reflejan tus
        operaciones locales.
      </div>
      {inventory ? (
        <div className="metrics">
          <Metric
            title="Unidades disponibles"
            value={String(products.reduce((s, p) => s + p.stock, 0))}
            detail="En la bodega asignada"
            icon={<Package />}
          />
          <Metric
            title="Productos bajo mínimo"
            value={String(products.filter((p) => p.stock < p.min).length)}
            detail="Requieren reposición"
            icon={<AlertTriangle />}
          />
          <Metric
            title="Recepciones pendientes"
            value={String(
              state.purchases.filter(
                (p) => p.branch === branch && p.status !== "Recibido",
              ).length,
            )}
            detail="Pedidos por completar"
            icon={<Truck />}
          />
        </div>
      ) : (
        <div className="metrics">
          <Metric
            title="Ventas netas registradas"
            value={money(completed.reduce((n, s) => n + s.total, 0))}
            detail="Excluye ventas devueltas"
            icon={<Wallet />}
          />
          <Metric
            title="Promedio por venta"
            value={money(
              completed.length
                ? completed.reduce((n, s) => n + s.total, 0) / completed.length
                : 0,
            )}
            detail="Total dividido por ventas"
            icon={<ReceiptText />}
          />
          <Metric
            title="Transacciones"
            value={String(sales.length)}
            detail="En tu ámbito autorizado"
            icon={<ShoppingBasket />}
          />
        </div>
      )}
      <section className="panel">
        <div className="panel-heading">
          <h2>
            {inventory
              ? "Existencias por producto"
              : period === "Hoy"
                ? "Ventas por hora · ejemplo"
                : "Distribución de una jornada de la semana · ejemplo"}
          </h2>
        </div>
        {inventory ? (
          <div className="stock-bars">
            {products.map((p) => (
              <div key={p.id}>
                <span>{p.name}</span>
                <div>
                  <i
                    style={{ width: Math.min(100, (p.stock / 60) * 100) + "%" }}
                  />
                </div>
                <strong>{p.stock}</strong>
              </div>
            ))}
          </div>
        ) : (
          <Chart />
        )}
      </section>
      {!inventory && (
        <section className="panel section-space">
          <div className="panel-heading">
            <h2>Operaciones incluidas en la exportación</h2>
          </div>
          <SaleTable sales={sales} />
        </section>
      )}
    </>
  );
}
function Branches() {
  const { state, role, branch, update } = useApp();
  const [edit, setEdit] = useState<string | null>(null);
  const [error, setError] = useState("");
  const writable = role === "owner" || role === "superadmin";
  return (
    <>
      <Heading
        title="Sucursales"
        description="Cada local tiene su ritmo. Tu negocio tiene una sola dirección."
      >
        {writable && (
          <Button
            onClick={() => {
              setEdit("");
              setError("");
            }}
          >
            <Plus size={16} /> Nueva sucursal
          </Button>
        )}
      </Heading>
      {!writable && (
        <div className="info-banner">
          Acceso a la sucursal asignada. La estructura empresarial la administra
          el propietario.
        </div>
      )}
      <div className="branch-grid">
        {Object.entries(state.branches)
          .filter(([name]) => writable || name === branch)
          .map(([name, b], i) => (
            <article className="panel branch-card" key={name}>
              <div className={"branch-art branch-art-" + i}>
                <Store size={55} />
                <span>{state.business.toUpperCase()}</span>
              </div>
              <div>
                <Tag tone="green">Sucursal activa</Tag>
                <h2>{name}</h2>
                <p>{b.address || "Dirección de demostración"} · Santiago</p>
                <div className="detail-grid">
                  <span>
                    Productos<strong>{b.products.length}</strong>
                  </span>
                  <span>
                    Caja 01<strong>{b.open ? "Abierta" : "Cerrada"}</strong>
                  </span>
                </div>
                <small>{b.hours || "Lunes a sábado · 08:00–21:00"}</small>
                <Button
                  variant="outline"
                  onClick={() => {
                    setEdit(name);
                    setError("");
                  }}
                >
                  {writable
                    ? "Editar sucursal y recursos"
                    : "Ver recursos de sucursal"}{" "}
                  <ArrowRight size={15} />
                </Button>
              </div>
            </article>
          ))}
      </div>
      <Modal
        title={edit === "" ? "Crear sucursal" : "Sucursal · " + edit}
        open={edit !== null}
        onClose={() => setEdit(null)}
      >
        {edit !== null && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!writable) return;
              const f = new FormData(e.currentTarget);
              const name = edit || String(f.get("name")).trim();
              if (!edit && state.branches[name]) {
                setError("Ya existe una sucursal con ese nombre.");
                return;
              }
              update(
                (s) => {
                  if (!edit)
                    s.branches[name] = {
                      products: s.branches.Providencia.products.map((p) => ({
                        ...p,
                        stock: 0,
                      })),
                      open: false,
                      fund: 0,
                      cash: 0,
                      card: 0,
                      counted: null,
                      movements: [],
                    };
                  s.branches[name].address = String(f.get("address"));
                  s.branches[name].hours = String(f.get("hours"));
                  s.branches[name].warehouse = String(f.get("warehouse"));
                },
                edit
                  ? "Sucursal actualizada"
                  : "Sucursal creada con caja y bodega",
              );
              setEdit(null);
            }}
          >
            {!edit && (
              <Field label="Nombre de la sucursal">
                <input name="name" required minLength={3} />
              </Field>
            )}
            <Field label="Dirección">
              <input
                name="address"
                required
                defaultValue={edit ? state.branches[edit]?.address : ""}
                disabled={!writable}
              />
            </Field>
            <Field label="Horario">
              <input
                name="hours"
                required
                defaultValue={
                  edit
                    ? state.branches[edit]?.hours
                    : "Lunes a sábado · 08:00–21:00"
                }
                disabled={!writable}
              />
            </Field>
            <Field label="Nombre de la bodega">
              <input
                name="warehouse"
                required
                defaultValue={
                  edit
                    ? state.branches[edit]?.warehouse || "Bodega principal"
                    : "Bodega principal"
                }
                disabled={!writable}
              />
            </Field>
            <div className="info-banner">
              <Wallet size={17} /> Caja 01 · Terminal de demostración habilitado
            </div>
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
            {writable && <Button className="full">Guardar sucursal</Button>}
          </form>
        )}
      </Modal>
    </>
  );
}

function Team() {
  const { state, role, branch, update } = useApp();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <>
      <Heading
        title="Equipo y permisos"
        description="Las herramientas correctas para cada persona."
      >
        {can(role, "team") && (
          <Button onClick={() => setOpen(true)}>
            <Plus size={16} /> Agregar integrante
          </Button>
        )}
      </Heading>
      <div className="info-banner">
        <ShieldCheck size={17} />{" "}
        {can(role, "team")
          ? "Los roles siguen la matriz del reporte. Las cuentas son ficticias y no se envían invitaciones."
          : "Consulta de tu equipo asignado. No puedes asignar roles superiores ni cambiar permisos."}
      </div>
      <section className="panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Integrante</th>
                <th>Rol</th>
                <th>Sucursal</th>
                <th>Estado</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {state.team
                .filter((p) => role !== "admin" || p.branch === branch)
                .map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="product-cell">
                        <span className="avatar">
                          {p.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </span>
                        <strong>{p.name}</strong>
                      </div>
                    </td>
                    <td>{roles.find((r) => r.id === p.role)?.short}</td>
                    <td>{p.branch}</td>
                    <td>
                      <Tag tone={p.active ? "green" : ""}>
                        {p.active ? "Activo" : "Inactivo"}
                      </Tag>
                    </td>
                    <td>
                      {can(role, "team") && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelected(p.id)}
                        >
                          {p.active ? "Desactivar" : "Reactivar"}
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
      <Modal
        title="Agregar integrante de ejemplo"
        open={open}
        onClose={() => setOpen(false)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!can(role, "team")) return;
            const f = new FormData(e.currentTarget);
            update((s) => {
              s.team.push({
                id: Date.now(),
                name: String(f.get("name")),
                role: String(f.get("role")) as Role,
                branch: String(f.get("branch")),
                active: true,
              });
            }, "Integrante agregado sin enviar invitaciones");
            setOpen(false);
          }}
        >
          <Field label="Nombre de ejemplo">
            <input name="name" required minLength={3} />
          </Field>
          <Field label="Rol">
            <StyledSelect name="role">
              {roles
                .filter((r) => !["owner", "superadmin"].includes(r.id))
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
            </StyledSelect>
          </Field>
          <Field label="Sucursal">
            <StyledSelect name="branch">
              {Object.keys(state.branches).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </StyledSelect>
          </Field>
          <Button className="full">Agregar al equipo</Button>
        </form>
      </Modal>
      <Modal
        title="Confirmar cambio de acceso"
        open={selected !== null}
        onClose={() => setSelected(null)}
      >
        <p>
          Se cambiará el estado de este integrante de ejemplo. Las tarjetas de
          roles de la demo permanecen disponibles.
        </p>
        <div className="modal-actions">
          <Button variant="outline" onClick={() => setSelected(null)}>
            Cancelar
          </Button>
          <Button
            onClick={() => {
              if (!can(role, "team")) return;
              update((s) => {
                const p = s.team.find((p) => p.id === selected)!;
                p.active = !p.active;
              }, "Estado del integrante actualizado");
              setSelected(null);
            }}
          >
            Confirmar cambio
          </Button>
        </div>
      </Modal>
    </>
  );
}
function SettingsPage() {
  const { state, role, branch, update } = useApp();
  const [tab, setTab] = useState("General");
  return (
    <>
      <Heading
        title="Configuración"
        description="Haz que el sistema trabaje a la manera de tu negocio."
      />
      <section className="panel settings-panel">
        <div className="tabs">
          {(role === "admin"
            ? ["General", "Documentos y pagos", "Integraciones"]
            : ["General", "Documentos y pagos", "Integraciones", "Bitácora"]
          ).map((t) => (
            <button
              key={t}
              className={tab === t ? "active" : ""}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="settings-inner">
          {tab === "General" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (role === "admin") return;
                const f = new FormData(e.currentTarget);
                update((s) => {
                  s.business = String(f.get("name"));
                  s.settings.receipt = String(f.get("receipt"));
                  s.settings.lowStock = f.get("alerts") === "on";
                }, "Preferencias guardadas");
              }}
            >
              <h2>Datos de tu negocio</h2>
              <p className="muted">Información visible en la demostración.</p>
              <Field label="Nombre comercial">
                <input
                  name="name"
                  defaultValue={state.business}
                  required
                  disabled={role === "admin"}
                />
              </Field>
              <Field label="Mensaje del comprobante">
                <textarea
                  name="receipt"
                  disabled={role === "admin"}
                  defaultValue={state.settings.receipt}
                  required
                />
              </Field>
              <label className="checkbox-line">
                <input
                  name="alerts"
                  disabled={role === "admin"}
                  type="checkbox"
                  defaultChecked={state.settings.lowStock}
                />{" "}
                Mostrar alertas de stock bajo
              </label>
              {role !== "admin" ? (
                <Button>Guardar cambios</Button>
              ) : (
                <p className="info-banner">
                  Los parámetros globales los gestiona el propietario. Tu acceso
                  es de consulta.
                </p>
              )}
            </form>
          ) : tab === "Documentos y pagos" ? (
            <>
              <h2>Ventas claras, documentos identificados</h2>
              <div className="request-row">
                <ReceiptText />
                <div>
                  <strong>Comprobante de demostración</strong>
                  <p>Sin folios reales ni validez tributaria.</p>
                </div>
                <Tag tone="green">Habilitado</Tag>
              </div>
              <div className="request-row">
                <Wallet />
                <div>
                  <strong>Efectivo, tarjeta, mixto y fiado autorizado</strong>
                  <p>Todos los pagos son simulados.</p>
                </div>
              </div>
            </>
          ) : tab === "Integraciones" ? (
            <>
              <h2>Estado de las conexiones</h2>
              {[
                "Servicio de Impuestos Internos",
                "Terminal de pago",
                "Lector de código de barras",
              ].map((n) => (
                <div className="request-row" key={n}>
                  <Globe />
                  <div>
                    <strong>{n}</strong>
                    <p>
                      {n === "Lector de código de barras"
                        ? "La búsqueda admite códigos escritos."
                        : "No hay credenciales ni conexiones reales."}
                    </p>
                  </div>
                  <Tag>Simulado</Tag>
                </div>
              ))}
            </>
          ) : (
            <>
              <h2>Actividad de la demostración</h2>
              {state.audit.map((a, i) => (
                <div className="activity-row" key={i}>
                  <span className="status-dot" />
                  {a}
                </div>
              ))}
            </>
          )}
        </div>
      </section>
    </>
  );
}
function Platform() {
  const { state, update } = useApp();
  const [tab, setTab] = useState("Almacenes");
  const [selected, setSelected] = useState<number | null>(null);
  const [detail, setDetail] = useState<number | null>(null);
  const [plan, setPlan] = useState("");
  const [reason, setReason] = useState("");
  return (
    <>
      <Heading
        title="Panel global"
        description="El pulso de la plataforma Blueprint, en un solo lugar."
      >
        <Tag tone="green">● Entorno de simulación</Tag>
      </Heading>
      <div className="metrics">
        <Metric
          title="Almacenes"
          value={String(state.stores.length)}
          detail="Cuentas de demostración"
          icon={<Store />}
        />
        <Metric
          title="Activos"
          value={String(state.stores.filter((s) => s.active).length)}
          detail="Almacenes habilitados"
          icon={<Check />}
        />
        <Metric
          title="Incidencias"
          value="1"
          detail="Integración DTE de ejemplo"
          icon={<AlertTriangle />}
        />
      </div>
      <section className="panel">
        <div className="tabs">
          {["Almacenes", "Planes", "Soporte", "Monitoreo"].map((t) => (
            <button
              key={t}
              className={tab === t ? "active" : ""}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        {tab === "Almacenes" ? (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Almacén</th>
                  <th>Identificador demo</th>
                  <th>Plan</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {state.stores.map((s) => (
                  <tr key={s.id}>
                    <td className="strong">{s.name}</td>
                    <td>EMP-{String(s.id).padStart(3, "0")}</td>
                    <td>{s.plan}</td>
                    <td>
                      <Tag tone={s.active ? "green" : "amber"}>
                        {s.active ? "Activo" : "Suspendido"}
                      </Tag>
                    </td>
                    <td>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setDetail(s.id);
                          setPlan(s.plan);
                        }}
                      >
                        Detalle
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelected(s.id);
                          setReason("");
                        }}
                      >
                        {s.active ? "Suspender almacén" : "Reactivar almacén"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : tab === "Planes" ? (
          <div className="plan-grid">
            {["Esencial", "Crece"].map((p) => (
              <div key={p}>
                <h2>{p}</h2>
                <p>
                  {p === "Esencial"
                    ? "POS, stock y caja"
                    : "Todas las funciones operativas y múltiples sucursales"}
                </p>
                <Tag>Plan de ejemplo · Sin contratación</Tag>
              </div>
            ))}
          </div>
        ) : tab === "Soporte" ? (
          <div className="request-row">
            <AlertTriangle />
            <div>
              <strong>Comprobante pendiente · La Esquina de Ana</strong>
              <p>
                Fallo de conexión DTE simulado. No se envían documentos reales.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() =>
                update((s) => {
                  s.audit.unshift(
                    "Incidencia DTE asignada a soporte para revisión",
                  );
                }, "Incidencia asignada al equipo de soporte")
              }
            >
              Enviar a soporte
            </Button>
          </div>
        ) : (
          <div className="settings-inner">
            <h2>Bitácora global de demostración</h2>
            <p className="muted">
              Las métricas y conexiones corresponden a una simulación local.
            </p>
            {state.audit.map((a, i) => (
              <div className="activity-row" key={i}>
                {a}
              </div>
            ))}
          </div>
        )}
      </section>
      <Modal
        title="Cambiar estado del almacén"
        open={selected !== null}
        onClose={() => setSelected(null)}
      >
        <p>
          Almacén:{" "}
          <strong>{state.stores.find((s) => s.id === selected)?.name}</strong>
        </p>
        <Field label="Motivo del cambio">
          <textarea
            minLength={5}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </Field>
        <Button
          disabled={reason.trim().length < 5}
          onClick={() => {
            update((s) => {
              const store = s.stores.find((x) => x.id === selected)!;
              store.active = !store.active;
              s.audit.unshift(store.name + " · " + reason);
            }, "Estado del almacén actualizado y auditado");
            setSelected(null);
          }}
        >
          Confirmar cambio
        </Button>
      </Modal>
      <Modal
        title={
          state.stores.find((s) => s.id === detail)?.name ||
          "Detalle del almacén"
        }
        open={detail !== null}
        onClose={() => setDetail(null)}
      >
        <Field label="Plan de demostración">
          <StyledSelect value={plan} onChange={(e) => setPlan(e.target.value)}>
            <option>Esencial</option>
            <option>Crece</option>
          </StyledSelect>
        </Field>
        <div className="info-banner">
          Integración DTE simulada · Sin credenciales almacenadas.
        </div>
        <Button
          onClick={() => {
            update((s) => {
              s.stores.find((x) => x.id === detail)!.plan = plan;
            }, "Plan de demostración actualizado");
            setDetail(null);
          }}
        >
          Guardar plan
        </Button>
        <p className="muted">
          Para explorar operaciones del negocio, usa los módulos de la
          navegación lateral. Cada acceso queda dentro de la demostración.
        </p>
      </Modal>
    </>
  );
}

function ProductEditor({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const { state, role, branch, update } = useApp();
  const [error, setError] = useState("");
  return (
    <Modal title="Editar producto y precio" open={!!product} onClose={onClose}>
      {product && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!can(role, "catalog")) return;
            const f = new FormData(e.currentTarget);
            const price = Number(f.get("price")),
              cost = Number(f.get("cost")),
              min = Number(f.get("min"));
            const code = String(f.get("code")).trim();
            if (
              price < 1 ||
              cost < 0 ||
              min < 0 ||
              ![price, cost, min].every(Number.isInteger)
            ) {
              setError("Usa valores enteros válidos en pesos y unidades.");
              return;
            }
            if (
              state.branches[branch].products.some(
                (p) => p.id !== product.id && p.code === code,
              )
            ) {
              setError("El código de barras ya está en uso.");
              return;
            }
            update((s) => {
              const p = s.branches[branch].products.find(
                (p) => p.id === product.id,
              )!;
              p.name = String(f.get("name")).trim();
              p.price = price;
              p.cost = cost;
              p.min = min;
              p.code = code;
            }, "Producto y precio actualizados");
            setError("");
            onClose();
          }}
        >
          <Field label="Nombre del producto">
            <input
              name="name"
              required
              minLength={2}
              defaultValue={product.name}
            />
          </Field>
          <Field label="Código de barras">
            <input
              name="code"
              required
              pattern="[0-9]{6,14}"
              defaultValue={product.code}
            />
          </Field>
          <div className="form-grid">
            <Field label="Precio de venta (CLP)">
              <input
                name="price"
                type="number"
                min="1"
                step="1"
                required
                defaultValue={product.price}
              />
            </Field>
            <Field label="Costo (CLP)">
              <input
                name="cost"
                type="number"
                min="0"
                step="1"
                required
                defaultValue={product.cost}
              />
            </Field>
            <Field label="Stock mínimo">
              <input
                name="min"
                type="number"
                min="0"
                step="1"
                required
                defaultValue={product.min}
              />
            </Field>
          </div>
          <p className="muted">
            Las existencias se modifican mediante movimientos trazables.
          </p>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <div className="modal-actions">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancelar
            </Button>
            <Button>Guardar producto</Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
