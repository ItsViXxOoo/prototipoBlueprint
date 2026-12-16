import { StyledSelect } from "./components/ui/styled-select";
import {
  MultiSelect,
  type MultiSelectGroup,
} from "./components/ui/multi-select";
import {
  useState,
  useEffect,
  createContext,
  useContext,
  useRef,
  type FormEvent,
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
  useNavigate,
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
  ChevronDown,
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
  adjustSale,
  buildSalesReport,
  closeCashTurn,
  confirmSale,
  customerBalance,
  openCashTurn,
  recordCashOperation,
  recordCustomerPayment,
  recordRejectedPayment,
} from "./commerce";
import {
  roles,
  modules,
  access,
  canInScope,
  allowedBranches,
  canManageRole,
  canManageTeamMember,
  approvalRoleForRequest,
  addProductToBrand,
  updateBrandProductIdentity,
  resolveNavigationContext,
  canGrantDelegation,
  revokeDelegation,
  grantDelegation,
  getActiveAssignments,
  assignmentBranchIds,
  assignmentCanInScope,
  canManageUserAssignment,
  addUserAssignment,
  editUserAssignment,
  revokeUserAssignment,
  setUserActive,
  type NavigationContext,
  type NavigationSelection,
  type Delegation,
  type UserAssignment,
  money,
  initialState,
  seedProducts,
  type State,
  type Role,
  type Module,
  type Product,
  type Sale,
  type SaleAdjustment,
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
  navigation: NavigationContext;
  selectBrand: (id: string) => void;
  selectBranch: (id: string) => void;
  openContextPicker: () => void;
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
      next.requests.forEach((request) => {
        if (request.status !== "Pendiente" || request.assignedTo) return;
        const source = next.branches[request.branch];
        if (!source) return;
        request.organizationId = source.organizationId;
        request.brandId = source.brandId;
        request.assignedTo = approvalRoleForRequest(
          next,
          request.by,
          request.type,
          request.branch,
        );
      });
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
        <Route path="/app/:role" element={<RoleHomeRedirect />} />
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
function RoleHomeRedirect() {
  const { role: roleId } = useParams();
  const role = roles.find((item) => item.id === roleId);
  return (
    <Navigate to={role ? `/app/${role.id}/${role.home}` : "/demo"} replace />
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
  const navigate = useNavigate();
  const contextRef = useRef<HTMLDetailsElement>(null);
  const role = roles.find((r) => r.id === params.role);
  const mod = modules.find((m) => m.id === params.module);
  const [selection, setSelection] = useState<NavigationSelection>({});
  const [mobile, setMobile] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [navExpanded, setNavExpanded] = useState<Record<string, boolean>>({});
  useEffect(() => setNavExpanded({}), [params.role]);
  useEffect(() => {
    if (!mobile) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMobile(false); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [mobile]);
  useEffect(() => {
    const module = params.module || "";
    const group = ["sucursales", "equipo", "ajustes"].includes(module) ? "ADMINISTRACIÓN"
      : ["reportes", "calendario"].includes(module) ? "ANÁLISIS"
      : ["inventario", "compras"].includes(module) ? "INVENTARIO Y COMPRAS"
      : ["pos", "ventas", "caja", "autorizaciones", "clientes"].includes(module) ? "VENTA Y CAJA" : "PRINCIPAL";
    setNavExpanded((current) => current[group] ? current : { ...current, [group]: true });
  }, [params.module]);
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (contextRef.current && !contextRef.current.contains(event.target as Node)) contextRef.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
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
  const summary = ["dashboard", "reportes", "sucursales", "equipo"].includes(
    mod.id,
  );
  const navigation = resolveNavigationContext(
    state,
    role.id,
    selection,
    summary,
  );
  const branch = navigation.activeBranchId;
  const contextBranches = role.id === "superadmin" ? [] : allowedBranches(state, role.id).filter((id) => state.branches[id].organizationId === navigation.organizationId);
  const canSwitchContext = role.id !== "superadmin" && (navigation.organizationIds.length > 1 || navigation.brandIds.length > 1 || contextBranches.length > 1 || role.id === "owner");
  const closeContextPicker = () => { if (contextRef.current) contextRef.current.open = false; };
  const openContextPicker = () => { if (contextRef.current) contextRef.current.open = true; };
  const selectBrand = (id: string) => {
    setSelection({
      organizationId: navigation.organizationId,
      brandId: id,
      branchId: "",
    });
    notify(
      id
        ? `Marca activa: ${state.brands.find((brand) => brand.id === id)?.name}`
        : "Mostrando todas las marcas autorizadas",
    );
  };
  const selectBranch = (id: string) => {
    setSelection({
      organizationId: navigation.organizationId,
      brandId: id ? state.branches[id].brandId : navigation.selectedBrandId,
      branchId: id,
    });
    notify(
      id
        ? `Sucursal activa: ${state.branches[id].name}`
        : "Mostrando todas las sucursales autorizadas",
    );
  };
  const organizationSettings = state.branches[branch]
    ? state.settingsByOrganization[state.branches[branch].organizationId]
    : undefined;
  const contextAlerts = organizationSettings?.lowStock
    ? navigation.scopeBranchIds.flatMap((id) =>
        state.branches[id].products
          .filter((product) => product.stock < product.min)
          .map((product) => ({ ...product, branchId: id })),
      )
    : [];
  if (role.id !== "superadmin" && !branch && mod.id !== "sucursales")
    return (
      <div className="not-found">
        <ShieldCheck size={42} />
        <h1>Sin sucursales asignadas</h1>
        <p>Necesitas una sucursal autorizada para usar este módulo.</p>
        <Button asChild>
          <Link to={role.id === "owner" ? "/app/owner/sucursales" : "/demo"}>
            {role.id === "owner" ? "Administrar sucursales" : "Elegir otro rol"}
          </Link>
        </Button>
      </div>
    );
  const base = "/app/" + role.id + "/";
  return (
    <Ctx.Provider
      value={{
        state,
        role: role.id,
        branch,
        navigation,
        selectBrand,
        selectBranch,
        openContextPicker,
        update,
        notify,
      }}
    >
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
          <nav>
            {([
              { label: "PRINCIPAL", ids: [role.home as Module] },
              { label: "VENTA Y CAJA", ids: ["pos", "ventas", "caja", "autorizaciones", "clientes"] },
              { label: "INVENTARIO Y COMPRAS", ids: ["inventario", "compras"] },
              { label: "ANÁLISIS", ids: ["reportes", "calendario"] },
              { label: "ADMINISTRACIÓN", ids: ["sucursales", "equipo", "ajustes"] },
            ] as { label: string; ids: Module[] }[]).map((group) => {
              const list = group.ids.filter((id) => group.label === "PRINCIPAL" ? id === role.home : id !== role.home && access[role.id].includes(id)).map((id) => modules.find((item) => item.id === id)!);
              return (
                list.length > 0 && (
                  <details className="nav-task-group" key={role.id + group.label} open={navExpanded[group.label] ?? (group.label === "PRINCIPAL" || group.label === (role.id === "inventory" ? "INVENTARIO Y COMPRAS" : "VENTA Y CAJA") || list.some((item) => item.id === mod.id))} onToggle={(event) => { const open = event.currentTarget.open; setNavExpanded((current) => current[group.label] === open ? current : { ...current, [group.label]: open }); }}>
                    <summary className="nav-label">{group.label}<ChevronDown size={13} /></summary>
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
                                q.status === "Pendiente" &&
                                q.assignedTo === role.id &&
                                allowedBranches(state, role.id).includes(
                                  q.branch,
                                ),
                            ).length > 0 && (
                              <i className="nav-count">
                                {
                                  state.requests.filter(
                                    (q) =>
                                      q.status === "Pendiente" &&
                                      q.assignedTo === role.id &&
                                      allowedBranches(state, role.id).includes(
                                        q.branch,
                                      ),
                                  ).length
                                }
                              </i>
                            )}
                        </NavLink>
                      );
                    })}
                  </details>
                )
              );
            })}
          </nav>
          <div className="sidebar-bottom">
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
        {mobile && <button type="button" className="sidebar-scrim mobile-only" aria-label="Cerrar menú" onClick={() => setMobile(false)} />}
        <div className="workspace-body">
          <header className="app-header">
            <button
              className="mobile-only"
              aria-label="Abrir menú"
              onClick={() => setMobile(true)}
            >
              <Menu />
            </button>
            <div className="app-location"><small>{role.id === "superadmin" ? "PLATAFORMA" : "ESPACIO DE TRABAJO"}</small><strong>{mod.name}</strong></div>
            <div className="workspace-context">
              {canSwitchContext ? (
                <details ref={contextRef} className="workspace-context-picker">
                  <summary aria-label={`Cambiar contexto: ${navigation.label}`}><span className="context-mark"><Store size={17} /></span><span className="context-current"><small>{navigation.level === "organization" ? "Organización" : navigation.level === "brand" ? "Marca comercial" : "Sucursal"}</small><strong>{navigation.label}</strong></span><ChevronDown size={16} /></summary>
                  <div className="workspace-context-menu">
                    <div className="context-menu-heading">Cambiar espacio de trabajo</div>
                    {(role.id === "owner" || navigation.organizationIds.length > 1) && <div className="context-menu-group"><small>ORGANIZACIÓN</small>{navigation.organizationIds.map((id) => <button type="button" key={id} aria-current={navigation.level === "organization" && navigation.organizationId === id ? "true" : undefined} onClick={() => { setSelection({ organizationId: id }); if (role.id === "owner" || role.id === "generalAdmin") navigate(base + "dashboard"); closeContextPicker(); }}>{role.id === "owner" ? "Todas las marcas de " : "Cambiar a "}{state.organizations.find((item) => item.id === id)?.name}{navigation.level === "organization" && navigation.organizationId === id && <Check size={15} />}</button>)}</div>}
                    {(role.id === "owner" || role.id === "generalAdmin") && <div className="context-menu-group"><small>MARCAS COMERCIALES</small>{navigation.brandIds.map((id) => <button type="button" key={id} aria-current={navigation.level === "brand" && navigation.selectedBrandId === id ? "true" : undefined} onClick={() => { selectBrand(id); navigate(base + "dashboard"); closeContextPicker(); }}>{state.brands.find((item) => item.id === id)?.name}{navigation.level === "brand" && navigation.selectedBrandId === id && <Check size={15} />}</button>)}</div>}
                    {contextBranches.length > 0 && <div className="context-menu-group"><small>SUCURSALES</small>{contextBranches.map((id) => <button type="button" key={id} aria-current={navigation.level === "branch" && branch === id ? "true" : undefined} onClick={() => { selectBranch(id); closeContextPicker(); }}>{state.branches[id].name}<span>{state.brands.find((item) => item.id === state.branches[id].brandId)?.name}</span>{navigation.level === "branch" && branch === id && <Check size={15} />}</button>)}</div>}
                  </div>
                </details>
              ) : <div className="workspace-context-fixed"><span className="context-mark"><Store size={17} /></span><span className="context-current"><small>{role.id === "superadmin" ? "Plataforma" : "Sucursal"}</small><strong>{role.id === "superadmin" ? "Blueprint" : navigation.label}</strong></span></div>}
            </div>
            <div className="header-tools">
              <span className="demo-pill">DEMO</span>
              {role.id !== "superadmin" && branch && (
                <button
                  aria-label="Ver notificaciones"
                  className="notification-button"
                  onClick={() => setNotifications(true)}
                >
                  <Bell size={19} />
                  {contextAlerts.length > 0 && <i />}
                </button>
              )}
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
          {contextAlerts.map((p) => (
            <Link
              key={p.branchId + ":" + p.id}
              onClick={() => {
                selectBranch(p.branchId);
                setNotifications(false);
              }}
              to={base + "inventario"}
            >
              <span className="product-emoji">{p.emoji}</span>
              <div>
                <strong>{p.name}</strong>
                <p>
                  {state.branches[p.branchId].name} · Quedan {p.stock} unidades.
                  Mínimo: {p.min}.
                </p>
              </div>
              <ChevronRight size={16} />
            </Link>
          ))}
          {contextAlerts.length === 0 && (
            <Empty
              title={
                organizationSettings?.lowStock
                  ? "Todo al día"
                  : "Avisos desactivados"
              }
              text={
                organizationSettings?.lowStock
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
function Chart({ sales, adjustments = [] }: { sales: Sale[]; adjustments?: SaleAdjustment[] }) {
  const hourOf = (at: string) => new Date(at).toLocaleTimeString("es-CL", { hour: "2-digit", hour12: false, timeZone: "America/Santiago" }) + ":00";
  const hourly: Record<string, number> = {};
  sales.forEach((sale) => { const hour = hourOf(sale.createdAt); hourly[hour] = (hourly[hour] ?? 0) + sale.total; });
  adjustments.forEach((item) => { const hour = hourOf(item.at); hourly[hour] = (hourly[hour] ?? 0) - item.amount; });
  const chartData = Object.entries(hourly).sort(([a], [b]) => a.localeCompare(b)).map(([hour, ventas]) => ({ hour, ventas }));
  if (!chartData.length) return <Empty title="Sin ventas en este período" text="El gráfico aparecerá al registrar operaciones." />;
  return (
    <div
      className="chart"
      role="img"
      aria-label="Ventas netas registradas por hora"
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
  const { state, role, branch, navigation, selectBrand, selectBranch, openContextPicker } =
    useApp();
  const [period, setPeriod] = useState("Hoy");
  const currentBranch = state.branches[branch];
  const summaryBranches = navigation.scopeBranchIds;
  const products = summaryBranches.flatMap((id) =>
    state.branches[id].products.map((product) => ({
      ...product,
      branchId: id,
      branchName: state.branches[id].name,
    })),
  );
  const report = buildSalesReport(state, summaryBranches, period === "Hoy" ? "today" : "week");
  const sales = report.sales;
  const total = report.netSales;
  return (
    <>
      <Heading
        title={
          navigation.level === "organization"
            ? "Resumen de la organización"
            : navigation.level === "brand"
              ? "Resumen de la marca"
              : "Tu sucursal, al día"
        }
        description={"Esto es lo que pasa en " + navigation.label + "."}
      >
        <StyledSelect
          aria-label="Período del resumen"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>Hoy</option>
          <option>Últimos 7 días</option>
        </StyledSelect>
        {navigation.level !== "branch" && summaryBranches.length > 1 ? <Button onClick={openContextPicker}><Store size={16} /> Elegir sucursal para vender</Button> : <Button asChild><Link to={"/app/" + role + "/pos"}><Plus size={16} /> Vender en {currentBranch.name}</Link></Button>}
      </Heading>
      {navigation.level === "organization" && (
        <section className="panel section-space scope-comparison">
          <div className="panel-heading">
            <div>
              <h2>Marcas comerciales</h2>
              <p>Resultados de las marcas de esta organización.</p>
            </div>
          </div>
          {navigation.brandIds.map((id) => {
            const brand = state.brands.find((item) => item.id === id)!;
            const brandBranches = summaryBranches.filter(
              (branchId) => state.branches[branchId].brandId === id,
            );
            const brandTotal = buildSalesReport(state, brandBranches, period === "Hoy" ? "today" : "week").netSales;
            return (
              <div className="request-row" key={id}>
                <Store size={19} />
                <div>
                  <strong>{brand.name}</strong>
                  <p>
                    {brandBranches.length} sucursales · {money(brandTotal)} en
                    ventas
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => selectBrand(id)}
                >
                  Ver marca
                </Button>
              </div>
            );
          })}
        </section>
      )}
      {navigation.level === "brand" && (
        <section className="panel section-space scope-comparison">
          <div className="panel-heading">
            <div>
              <h2>Sucursales de la marca</h2>
              <p>Selecciona un local para revisar su operación.</p>
            </div>
          </div>
          {summaryBranches.map((id) => (
            <div className="request-row" key={id}>
              <Store size={19} />
              <div>
                <strong>{state.branches[id].name}</strong>
                <p>
                  {money(buildSalesReport(state, [id], period === "Hoy" ? "today" : "week").netSales)}{" "}
                  en ventas · Caja{" "}
                  {state.branches[id].open ? "abierta" : "cerrada"}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => selectBranch(id)}
              >
                Ver sucursal
              </Button>
            </div>
          ))}
        </section>
      )}
      <div className="date-line">
        <CalendarDays size={14} />{" "}
        {new Intl.DateTimeFormat("es-CL", {
          dateStyle: "full",
          timeZone: "America/Santiago",
        }).format(new Date())}{" "}
        <span>•</span>{" "}
        {period === "Hoy" ? "Resumen de hoy" : "Últimos 7 días"}
      </div>
      <div className="metrics">
        <Metric
          title="Ventas registradas"
          value={money(total)}
          detail={
            period === "Hoy"
              ? `Operaciones de ${navigation.label}`
              : "Operaciones de los últimos 7 días"
          }
          icon={<Wallet />}
        />
        <Metric
          title="Transacciones"
          value={String(report.transactionCount)}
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
              .filter((c) => summaryBranches.includes(c.branch))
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
              <h2>Ventas netas por hora</h2>
              <p>Operaciones registradas en el período</p>
            </div>
            <Tag tone="green">● Ventas en CLP</Tag>
          </div>
          <Chart sales={sales} adjustments={report.adjustments} />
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
              <Link
                to={"/app/" + role + "/inventario"}
                key={p.branchId + ":" + p.id}
                onClick={() => selectBranch(p.branchId)}
              >
                <span className="product-emoji">{p.emoji}</span>
                <div>
                  <strong>{p.name}</strong>
                  <small>
                    {p.branchName} · Quedan {p.stock} · Mínimo {p.min}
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
          {navigation.level === "branch" && <div className="help-tip">
            <span>Un pequeño recordatorio</span>
            <p>
              Revisa los vencimientos de tus lácteos antes de recibir el próximo
              pedido.
            </p>
          </div>}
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
      {navigation.level === "branch" && <div className="quick-links">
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
      </div>}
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
                <small className="muted"> · {s.paymentStatus === "pending" ? "Cobro pendiente" : s.paymentStatus === "confirmed" ? "Cobrado" : "Cobro ajustado"}</small>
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
  const canEditPrice = canInScope(state, role, "catalogEditPrice", branch);
  const incomingTransfers = state.requests.filter(
    (request) =>
      request.type === "transferencia" &&
      request.destinationBranchId === branch &&
      request.status === "En tránsito",
  );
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
        {canInScope(state, role, "catalog", branch) && (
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
      {incomingTransfers.length > 0 &&
        canInScope(state, role, "stock", branch) && (
          <section className="panel section-space">
            <div className="panel-heading">
              <h2>Traslados por recibir</h2>
            </div>
            {incomingTransfers.map((request) => (
              <div className="request-row" key={request.id}>
                <Package size={20} />
                <div>
                  <strong>{request.title}</strong>
                  <p>
                    {request.quantity} unidades desde{" "}
                    {state.branches[request.branch]?.name}
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() =>
                    update((s) => {
                      const transfer = s.requests.find(
                        (r) => r.id === request.id,
                      );
                      if (
                        !transfer ||
                        transfer.status !== "En tránsito" ||
                        !transfer.destinationBranchId
                      )
                        return;
                      const sourceProduct = s.branches[
                        transfer.branch
                      ].products.find((p) => p.id === transfer.productId);
                      if (!sourceProduct) return;
                      const destination =
                        s.branches[transfer.destinationBranchId];
                      let destinationProduct = destination.products.find(
                        (p) => p.id === sourceProduct.id,
                      );
                      if (!destinationProduct) {
                        destinationProduct = { ...sourceProduct, stock: 0 };
                        destination.products.push(destinationProduct);
                      }
                      destinationProduct.stock += transfer.quantity || 0;
                      transfer.status = "Recibida";
                    }, "Traslado recibido y stock actualizado")
                  }
                >
                  Confirmar recepción
                </Button>
              </div>
            ))}
          </section>
        )}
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
      {!canInScope(state, role, "stock", branch) && (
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
            {canInScope(state, role, "catalog", branch) && (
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
            {canInScope(state, role, "stock", branch) && (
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
              const destinationBranchId = String(
                f.get("destinationBranchId") || "",
              );
              if (mode === "nuevo") {
                if (!canInScope(state, role, "catalog", branch)) return;
                const price = Number(f.get("price"));
                if (
                  Object.values(state.branches).some(
                    (candidate) =>
                      candidate.brandId === state.branches[branch].brandId &&
                      candidate.products.some(
                        (p) => p.code === String(f.get("code")),
                      ),
                  )
                ) {
                  setError("Ese código de barras ya existe.");
                  return;
                }
                if (price <= 0 || qty < 0 || !Number.isInteger(qty)) {
                  setError("Revisa precio y cantidad.");
                  return;
                }
                update((s) => {
                  addProductToBrand(s, branch, {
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
              if (!selected || !canInScope(state, role, "stock", branch))
                return;
              if (
                mode === "transferencia" &&
                (!destinationBranchId ||
                  destinationBranchId === branch ||
                  state.branches[destinationBranchId]?.brandId !==
                    state.branches[branch].brandId)
              ) {
                setError("Selecciona otra sucursal de la misma marca.");
                return;
              }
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
                  amount: qty
                    ? (s.branches[branch].products.find((p) => p.id === selected.id)?.price ?? 0) * qty
                    : undefined,
                  destinationBranchId:
                    mode === "transferencia" ? destinationBranchId : undefined,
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
                    <input
                      name="price"
                      type="number"
                      min="1"
                      required
                      disabled={!canEditPrice}
                    />
                  </Field>
                  <Field label="Costo CLP">
                    <input
                      name="cost"
                      type="number"
                      min="0"
                      required
                      disabled={!canEditPrice}
                    />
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
              <>
                {mode === "transferencia" && (
                  <Field label="Sucursal de destino">
                    <StyledSelect name="destinationBranchId" required>
                      <option value="">Seleccionar sucursal</option>
                      {Object.entries(state.branches)
                        .filter(
                          ([id, destination]) =>
                            id !== branch &&
                            destination.brandId ===
                              state.branches[branch].brandId,
                        )
                        .map(([id, destination]) => (
                          <option key={id} value={id}>
                            {destination.name}
                          </option>
                        ))}
                    </StyledSelect>
                  </Field>
                )}
                <Field label="Motivo del movimiento">
                  <textarea
                    name="reason"
                    required
                    minLength={5}
                    placeholder="Describe la diferencia o el motivo del movimiento."
                  />
                </Field>
              </>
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
  const canDiscount =
    canInScope(state, role, "approve", branch) || !!discountAuthorization;
  const b = state.branches[branch];
  const creditAuthorization = state.requests.find(
    (r) =>
      r.branch === branch &&
      r.type === "fiado" &&
      r.by === role &&
      r.status === "Aprobada",
  );
  const canCredit =
    canInScope(state, role, "credit", branch) || !!creditAuthorization;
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
    const input = { branch, operator: role, cart, method, received: Number(received), customerId: method === "Fiado" ? Number(customer) : undefined, discountPercent, at: new Date().toISOString() };
    let sale: Sale;
    try {
      sale = confirmSale(structuredClone(state), input);
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo confirmar la venta.");
      return;
    }
    if (failed && (method === "Tarjeta" || method === "Mixto")) {
      update((s) => recordRejectedPayment(s, branch, method, total, input.at), "Pago rechazado en la simulación; venta sin registrar");
      setError("Pago rechazado (simulado). No se registró la venta. Reintenta o cambia el medio de pago.");
      setFailed(false);
      return;
    }
    update((s) => { confirmSale(s, input); }, method === "Fiado" ? "Venta fiada registrada · Stock y deuda actualizados" : "Venta registrada · Stock y cobro actualizados");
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
          {method === "Fiado" ? "Registrar venta a fiado" : "Confirmar pago simulado"}
        </Button>
      </Modal>
      <Modal
        title={receipt?.paymentStatus === "pending" ? "Venta a fiado registrada" : "¡Venta completada!"}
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
              <p>{receipt.paymentStatus === "pending" ? "Cobro pendiente en la cuenta del cliente" : "Pago simulado confirmado"} · Comprobante de demostración</p>
              <p>
                {
                  state.brands.find(
                    (brand) => brand.id === state.branches[branch].brandId,
                  )?.name
                }{" "}
                · {state.branches[branch].name}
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
              <p>
                {
                  state.settingsByOrganization[
                    state.branches[branch].organizationId
                  ].receipt
                }
              </p>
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
  const turnMovements = state.cashMovements.filter((item) => item.branch === branch && item.turnId === b.turnId);
  const previousTurns = state.cashTurns.filter((item) => item.branch === branch && (!b.open || item.id !== b.turnId));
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
            <Tag>{turnMovements.length}</Tag>
          </div>
          {turnMovements.length ? (
            turnMovements.map((movement) => (
              <div className="activity-row" key={movement.id}>
                <span className="status-dot" />
                {movement.note} · {money(Math.abs(movement.amount))}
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
      <section className="panel section-space">
        <div className="panel-heading"><h2>Turnos anteriores</h2><Tag>{previousTurns.length}</Tag></div>
        {previousTurns.length ? previousTurns.map((turn) => (
          <details key={turn.id} className="cash-history-turn">
            <summary className="activity-row">
              <span className="status-dot" />
              {new Date(turn.openedAt).toLocaleString("es-CL")} · {turn.closedAt ? "Cerrado" : "Abierto"}
              <strong>{turn.closedAt ? `Arqueo ${money(turn.counted ?? 0)} · Diferencia ${money((turn.counted ?? 0) - (turn.expectedAtClose ?? 0))}` : "Sin cierre"}</strong>
            </summary>
            {state.cashMovements.filter((movement) => movement.branch === branch && movement.turnId === turn.id).slice().reverse().map((movement) => (
              <div className="activity-row" key={movement.id}>{movement.note}<strong>{money(movement.amount)}</strong></div>
            ))}
          </details>
        )) : <Empty title="Sin turnos anteriores" text="Los cierres quedarán disponibles en esta sesión." />}
      </section>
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
            const direction = String(f.get("direction"));
            const reason = String(f.get("reason") || "");
            if (modal === "movimiento" && role === "cashier") {
              update((s) => {
                s.requests.unshift({
                  id: Date.now(),
                  branch,
                  title: "Movimiento de caja",
                  reason: String(f.get("reason")),
                  type: direction,
                  quantity: n,
                  amount: n,
                  status: "Pendiente",
                  by: role,
                });
              }, "Movimiento enviado a autorización");
              setModal("");
              return;
            }
            try {
              const preview = structuredClone(state);
              if (modal === "apertura") openCashTurn(preview, branch, role, n);
              else if (modal === "cierre") closeCashTurn(preview, branch, role, n, reason);
              else recordCashOperation(preview, branch, role, direction as "income" | "expense" | "personal_withdrawal", n, reason);
            } catch (error) {
              setError(error instanceof Error ? error.message : "No se pudo registrar el movimiento.");
              return;
            }
            update(
              (s) => {
                if (modal === "apertura") {
                  openCashTurn(s, branch, role, n);
                } else if (modal === "cierre") {
                  const result = closeCashTurn(s, branch, role, n, reason);
                  if (n !== expected)
                    s.requests.unshift({
                      id: Date.now(),
                      branch,
                      title: "Descuadre de caja",
                      reason,
                      type: "incidencia",
                      quantity: result.difference,
                      status: "Pendiente",
                      by: role,
                    });
                } else {
                  recordCashOperation(s, branch, role, direction as "income" | "expense" | "personal_withdrawal", n, reason);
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
                <option value="income">Ingreso no asociado a venta</option>
                <option value="expense">Gasto operativo</option>
                <option value="personal_withdrawal">Retiro personal</option>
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
  const [saleAction, setSaleAction] = useState<"refund" | "void">("refund");
  const [returnItems, setReturnItems] = useState<Record<number, number>>({});
  const [requestError, setRequestError] = useState("");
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
              ["Venta", "Fecha", "Hora", "Total CLP", "Medio", "Estado comercial", "Estado de pago", "Documento demo"],
              ...sales.map((s) => [s.id, s.createdAt, s.time, s.total, s.method, s.status, s.paymentStatus, s.documentStatus]),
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
            <div className="detail-grid">
              <span>Venta<strong>{selected.status}</strong></span>
              <span>Pago<strong>{selected.paymentStatus === "pending" ? "Pendiente" : selected.paymentStatus === "confirmed" ? "Confirmado" : "Ajustado"}</strong></span>
              <span>Documento<strong>{selected.documentStatus === "voided" ? "Sin efecto" : selected.documentStatus === "adjustment_simulated" ? "Corrección simulada" : "Comprobante simulado"}</strong></span>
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
              <Button variant="outline" disabled={!selected.items.length || ["voided", "refunded"].includes(selected.commercialStatus)} onClick={() => {
                setSaleAction("refund");
                setReturnItems(Object.fromEntries(selected.items.map((item) => [item.id, item.qty - (selected.refundedItems[item.id] ?? 0)])));
                setRequestError("");
                setRequest(true);
              }}>
                Solicitar devolución o anulación
              </Button>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  if (saleAction === "refund" && Object.values(returnItems).every((qty) => qty === 0)) {
                    setRequestError("Selecciona al menos una unidad para devolver.");
                    return;
                  }
                  update((s) => {
                    s.requests.unshift({
                      id: Date.now(),
                      branch,
                      title: (saleAction === "void" ? "Anulación" : "Devolución") + " · " + selected.id,
                      reason: String(f.get("reason")),
                      type: "venta:" + selected.id,
                      saleAction,
                      returnItems: saleAction === "void" ? Object.fromEntries(selected.items.map((item) => [item.id, item.qty])) : returnItems,
                      saleId: selected.id,
                      amount: selected.total,
                      status: "Pendiente",
                      by: role,
                    });
                  }, "Incidencia enviada para revisión");
                  setSelected(null);
                  setRequest(false);
                }}
              >
                <Field label="Tipo">
                  <StyledSelect value={saleAction} onChange={(e) => setSaleAction(e.target.value as "refund" | "void")}>
                    <option value="refund">Devolución de productos</option>
                    {selected.commercialStatus === "completed" && state.branches[branch].open && selected.turnId === state.branches[branch].turnId && <option value="void">Anulación completa del turno</option>}
                  </StyledSelect>
                </Field>
                {saleAction === "refund" && selected.items.map((item) => (
                  <Field key={item.id} label={`${state.branches[branch].products.find((p) => p.id === item.id)?.name || "Producto"} · máximo ${item.qty - (selected.refundedItems[item.id] ?? 0)}`}>
                    <input type="number" min="0" max={item.qty - (selected.refundedItems[item.id] ?? 0)} step="1" value={returnItems[item.id] ?? 0} onChange={(e) => setReturnItems((current) => ({ ...current, [item.id]: Number(e.target.value) }))} />
                  </Field>
                ))}
                <Field label="Motivo">
                  <textarea name="reason" minLength={5} required />
                </Field>
                {requestError && <p className="error" role="alert">{requestError}</p>}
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
  const { state, role, branch, navigation, update } = useApp();
  const [create, setCreate] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [filterType, setFilterType] = useState<string>("Todos");
  const [filterStatus, setFilterStatus] = useState<string>("Todos");
  const [filterBranch, setFilterBranch] = useState<string>("Todas");
  const scopeBranches = navigation.scopeBranchIds;
  const list = state.requests.filter((r) => {
    if (!scopeBranches.includes(r.branch)) return false;
    if (r.assignedTo !== role && r.by !== role) return false;
    if (filterType !== "Todos" && r.type !== filterType) return false;
    if (filterStatus !== "Todos" && r.status !== filterStatus) return false;
    if (filterBranch !== "Todas" && r.branch !== filterBranch) return false;
    return true;
  });
  const current = state.requests.find((r) => r.id === selected);
  const allowed = (type: string, assignedTo?: Role, requestBranch?: string) => {
    const b = requestBranch ?? branch;
    return (
      canInScope(state, role, "approve", b) &&
      assignedTo === role &&
      (role !== "supervisor" ||
        [
          "incidencia",
          "descuento",
          "fiado",
          "ingreso",
          "retiro",
          "income",
          "expense",
          "personal_withdrawal",
        ].includes(type) ||
        (role === "supervisor" && type.startsWith("venta:")))
    );
  };
  return (
    <>
      <Heading
        title={
          canInScope(state, role, "approve", branch)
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
          <div>
            <h2>Bandeja de solicitudes</h2>
            <Tag tone="amber">
              {list.filter((r) => r.status === "Pendiente").length} pendientes
            </Tag>
          </div>
          <div className="table-toolbar" style={{ marginTop: 10 }}>
            <StyledSelect
              aria-label="Tipo de solicitud"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option>Todos</option>
              <option>incidencia</option>
              <option>descuento</option>
              <option>fiado</option>
              <option>reposicion</option>
              <option>venta:</option>
            </StyledSelect>
            <StyledSelect
              aria-label="Estado"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option>Todos</option>
              <option>Pendiente</option>
              <option>Aprobada</option>
              <option>Rechazada</option>
              <option>Vencida</option>
              <option>Utilizada</option>
            </StyledSelect>
            <StyledSelect
              aria-label="Sucursal"
              value={filterBranch}
              onChange={(e) => setFilterBranch(e.target.value)}
            >
              <option>Todas</option>
              {scopeBranches.map((id) => (
                <option key={id} value={id}>
                  {state.branches[id]?.name}
                </option>
              ))}
            </StyledSelect>
          </div>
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
              {r.status === "Pendiente" && allowed(r.type, r.assignedTo, r.branch) && (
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
              const targetBranch = current.branch ?? branch;
              if (
                !allowed(current.type, current.assignedTo, targetBranch) ||
                current.status !== "Pendiente"
              )
                return;
              if (approve && current.type.startsWith("venta:")) {
                try {
                  adjustSale(
                    structuredClone(state),
                    targetBranch,
                    current.type.slice(6),
                    current.saleAction ?? "refund",
                    current.returnItems ?? {},
                    role,
                  );
                } catch (error) {
                  setError(error instanceof Error ? error.message : "No se pudo corregir la venta.");
                  return;
                }
              }
              if (
                approve &&
                ["income", "expense", "personal_withdrawal"].includes(current.type)
              ) {
                try {
                  recordCashOperation(
                    structuredClone(state),
                    targetBranch,
                    role,
                    current.type as "income" | "expense" | "personal_withdrawal",
                    current.quantity ?? 0,
                    current.reason,
                  );
                } catch (error) {
                  setError(error instanceof Error ? error.message : "No se pudo autorizar el movimiento.");
                  return;
                }
              }

              const p = state.branches[targetBranch].products.find(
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
                current.type === "transferencia" &&
                (!current.destinationBranchId ||
                  state.branches[current.destinationBranchId]?.brandId !==
                    state.branches[targetBranch].brandId)
              ) {
                setError(
                  "El destino del traslado ya no pertenece a esta marca.",
                );
                return;
              }
              update(
                (s) => {
                  const r = s.requests.find((x) => x.id === current.id)!;
                  r.status = approve ? "Aprobada" : "Rechazada";
                  r.resolvedAt = new Date().toISOString();
                  r.resolutionReason = String(f.get("reason"));
                  r.reason += " · Resolución: " + f.get("reason");
                  if (!approve) return;
                  const b = s.branches[targetBranch];
                  const product = b.products.find((x) => x.id === r.productId);
                  if (product && r.quantity !== undefined) {
                    if (r.type === "conteo" || r.type === "ajuste")
                      product.stock = r.quantity;
                    if (r.type === "merma") product.stock -= r.quantity;
                    if (r.type === "transferencia") {
                      product.stock -= r.quantity;
                      r.status = "En tránsito";
                    }
                  }
                  if (r.type === "reposicion" && r.productId && r.quantity) {
                    s.purchases.unshift({
                      id: Date.now(),
                      branch: targetBranch,
                      supplier: r.supplier || "Proveedor por confirmar",
                      productId: r.productId,
                      qty: r.quantity,
                      received: 0,
                      status: "Por recibir",
                    });
                  }
                  if (
                    ["income", "expense", "personal_withdrawal"].includes(r.type)
                  )
                    recordCashOperation(
                      s,
                      targetBranch,
                      role,
                      r.type as "income" | "expense" | "personal_withdrawal",
                      r.quantity ?? 0,
                      r.reason,
                    );
                  if (r.type.startsWith("venta:")) {
                    adjustSale(
                      s,
                      targetBranch,
                      r.type.slice(6),
                      r.saleAction ?? "refund",
                      r.returnItems ?? {},
                      role,
                    );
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
  const [history, setHistory] = useState<number | null>(null);
  const historyCustomer = state.customers.find((item) => item.id === history);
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
        {canInScope(state, role, "customer", branch) && (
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
        {canInScope(state, role, "credit", branch)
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
                  <td className="strong">{money(customerBalance(c))}</td>
                  <td>{money(c.limit)}</td>
                  <td>
                    <Tag tone="green">{money(c.limit - customerBalance(c))}</Tag>
                  </td>
                  <td>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!customerBalance(c)}
                      onClick={() => {
                        setModal(c.id);
                        setError("");
                      }}
                    >
                      Registrar abono
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setHistory(c.id)}>Ver historial</Button>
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
            if (modal === null) return;
            const f = new FormData(e.currentTarget);
            const n = Number(f.get("amount"));
            if (!Number.isInteger(n) || n < 0) {
              setError("Ingresa un monto válido.");
              return;
            }
            if (modal === 0) {
              if (!canInScope(state, role, "customer", branch)) return;
              update((s) => {
                s.customers.push({
                  id: Date.now(),
                  name: String(f.get("name")),
                  debt: 0,
                  limit: n,
                  branch,
                  entries: [],
                });
              }, "Cliente agregado");
            } else {
              const customerId = modal;
              try {
                recordCustomerPayment(structuredClone(state), branch, customerId, n, role);
              } catch (error) {
                setError(error instanceof Error ? error.message : "No se pudo registrar el abono.");
                return;
              }
              update((s) => {
                recordCustomerPayment(s, branch, customerId, n, role);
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
      <Modal title={`Cuenta de ${historyCustomer?.name || "cliente"}`} open={history !== null} onClose={() => setHistory(null)}>
        {historyCustomer?.entries.slice().reverse().map((entry) => (
          <div className="activity-row" key={entry.id}>
            <span className="status-dot" />
            <span>{new Date(entry.at).toLocaleDateString("es-CL")} · {entry.note}</span>
            <strong>{entry.kind === "charge" || entry.kind === "cash_return" ? "+" : "−"}{money(entry.amount)}</strong>
          </div>
        ))}
        {historyCustomer && <div className="payment-total"><small>Saldo pendiente</small><strong>{money(customerBalance(historyCustomer))}</strong></div>}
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
          {canInScope(state, role, "purchase", branch)
            ? "Crear pedido"
            : "Solicitar reposición"}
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
                      {canInScope(state, role, "receive", branch) && (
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
            ? canInScope(state, role, "purchase", branch)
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
              if (canInScope(state, role, "purchase", branch))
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
                  const product = s.branches[branch].products.find(
                    (p) => p.id === Number(f.get("product")),
                  );
                  s.requests.unshift({
                    id: Date.now(),
                    branch,
                    title: "Reposición de " + qty + " unidades",
                    reason:
                      String(f.get("supplier")) +
                      " · " +
                      product?.name,
                    type: "reposicion",
                    productId: Number(f.get("product")),
                    quantity: qty,
                    amount: product ? product.price * qty : undefined,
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
              ? canInScope(state, role, "purchase", branch)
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
        {canInScope(state, role, "event", branch) && (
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
            if (!canInScope(state, role, "event", branch)) return;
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
  const { state, role, navigation } = useApp();
  const [period, setPeriod] = useState("Hoy");
  const inventory = role === "inventory";
  const scopeBranches = navigation.scopeBranchIds;
  const scopeLabel = navigation.label;
  const report = buildSalesReport(state, scopeBranches, period === "Hoy" ? "today" : "week", new Date().toISOString(), role === "cashier" ? role : undefined);
  const sales = report.sales;
  const products = Array.from(
    scopeBranches
      .reduce((result, id) => {
        state.branches[id].products.forEach((product) => {
          const key = `${state.branches[id].brandId}:${product.code}`;
          const existing = result.get(key);
          if (existing) {
            existing.stock += product.stock;
            existing.min += product.min;
          } else result.set(key, { ...product, reportKey: key });
        });
        return result;
      }, new Map<string, Product & { reportKey: string }>())
      .values(),
  );
  return (
    <>
      <Heading
        title={inventory ? "Reportes de inventario" : "Reportes y estadísticas"}
        description={
          role === "cashier"
            ? "Tus ventas y cobros del período seleccionado."
            : "Información para tomar mejores decisiones en " + scopeLabel + "."
        }
      >
        <StyledSelect
          aria-label="Período del reporte"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>Hoy</option>
          <option>Últimos 7 días</option>
        </StyledSelect>
        <Button
          variant="outline"
          onClick={() =>
            download(
              "reporte-demo.csv",
              inventory
                ? [
                    ["Producto", "Stock del ámbito", "Mínimo del ámbito"],
                    ...products.map((p) => [p.name, p.stock, p.min]),
                  ]
                : [
                    ["Fecha", "Tipo", "Venta", "Sucursal", "Monto", "Estado"],
                    ...sales.map((s) => [
                      s.createdAt,
                      "Venta neta",
                      s.id,
                      state.branches[s.branch]?.name || s.branch,
                      s.total,
                      s.status,
                    ]),
                    ...report.adjustments.map((item) => [item.at, item.action === "void" ? "Anulación" : "Devolución", item.saleId, state.branches[item.branch]?.name || item.branch, -item.amount, "Corrección de venta"]),
                    ...report.movements.filter((item) => !["opening", "closing"].includes(item.kind)).map((item) => [item.at, item.kind, item.saleId || "", state.branches[item.branch]?.name || item.branch, item.amount, item.note]),
                  ],
            )
          }
        >
          <ArrowDownToLine size={16} /> Exportar datos locales
        </Button>
      </Heading>
      <div className="info-banner">
        Ámbito: {scopeLabel} ·{" "}
        {inventory
          ? "Stock y logística"
          : role === "cashier"
            ? "Ventas propias"
            : "Ventas del ámbito autorizado"}{" "}
        · {period}. Las ventas y los movimientos se calculan con las operaciones fechadas de esta sesión.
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
                (p) =>
                  scopeBranches.includes(p.branch) && p.status !== "Recibido",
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
            value={money(report.netSales)}
            detail="Ventas menos anulaciones y devoluciones"
            icon={<Wallet />}
          />
          <Metric
            title="Cobros registrados"
            value={money(report.collections)}
            detail="Ventas cobradas y abonos, menos reintegros"
            icon={<ReceiptText />}
          />
          <Metric
            title="Gastos operativos"
            value={money(report.expenses)}
            detail="Egresos del negocio"
            icon={<ShoppingBasket />}
          />
          <Metric title="Retiros personales" value={money(report.personalWithdrawals)} detail="Separados de los gastos" icon={<Wallet />} />
          <Metric title="Ventas registradas" value={String(report.transactionCount)} detail="Incluye anulaciones del período" icon={<ReceiptText />} />
        </div>
      )}
      <section className="panel">
        <div className="panel-heading">
          <h2>
            {inventory
              ? "Existencias por producto"
              : period === "Hoy"
                ? "Ventas netas por hora"
                : "Ventas netas por hora · últimos 7 días"}
          </h2>
        </div>
        {inventory ? (
          <div className="stock-bars">
            {products.map((p) => (
              <div key={p.reportKey}>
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
          <Chart sales={sales} adjustments={report.adjustments} />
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
  const { state, role, navigation, update } = useApp();
  const [edit, setEdit] = useState<string | null>(null);
  const [createBrand, setCreateBrand] = useState(false);
  const [createEntity, setCreateEntity] = useState(false);
  const [error, setError] = useState("");
  const writable = role === "owner";
  const visibleBranches = navigation.scopeBranchIds;
  const organizationId = navigation.organizationId;
  const visibleBrands = state.brands.filter(
    (brand) =>
      brand.organizationId === organizationId &&
      (!navigation.selectedBrandId ||
        brand.id === navigation.selectedBrandId) &&
      (role === "owner" ||
        state.assignments[role].brandIds.includes(brand.id) ||
        visibleBranches.some((id) => state.branches[id].brandId === brand.id)),
  );
  return (
    <>
      <Heading
        title="Sucursales"
        description="Consulta los locales de tus marcas autorizadas."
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
      <section className="panel section-space">
        <div className="panel-heading">
          <div>
            <h2>
              {
                state.organizations.find(
                  (organization) => organization.id === organizationId,
                )?.name
              }
            </h2>
            <p>Marcas comerciales y sucursales autorizadas</p>
          </div>
          {writable && (
            <Button variant="outline" onClick={() => setCreateBrand(true)}>
              <Plus size={16} /> Nueva marca
            </Button>
          )}
        </div>
        {visibleBrands.map((brand) => (
          <div className="request-row" key={brand.id}>
            <Store size={19} />
            <div>
              <strong>{brand.name}</strong>
              <p>
                {
                  Object.values(state.branches).filter(
                    (item) => item.brandId === brand.id,
                  ).length
                }{" "}
                sucursales
              </p>
            </div>
          </div>
        ))}
        {writable && (
          <div className="request-row">
            <ShieldCheck size={19} />
            <div>
              <strong>Empresas y contribuyentes</strong>
              <p>
                {state.legalEntities
                  .filter((entity) => entity.organizationId === organizationId)
                  .map((entity) => entity.name)
                  .join(" · ")}
              </p>
            </div>
            <Button variant="outline" onClick={() => setCreateEntity(true)}>
              Agregar empresa
            </Button>
          </div>
        )}
      </section>
      {!writable && (
        <div className="info-banner">
          Puedes consultar tus sucursales autorizadas. La estructura empresarial la administra el propietario.
        </div>
      )}
      <div className="branch-grid">
        {Object.entries(state.branches)
          .filter(([id]) => visibleBranches.includes(id))
          .map(([name, b], i) => (
            <article className="panel branch-card" key={name}>
              <div className={"branch-art branch-art-" + i}>
                <Store size={55} />
                <span>
                  {state.brands
                    .find((brand) => brand.id === b.brandId)
                    ?.name.toUpperCase()}
                </span>
              </div>
              <div>
                <Tag tone={navigation.level === "branch" && navigation.activeBranchId === name ? "green" : ""}>{navigation.level === "branch" && navigation.activeBranchId === name ? "En vista" : "Sucursal"}</Tag>
                <h2>{b.name}</h2>
                <p>
                  {state.brands.find((brand) => brand.id === b.brandId)?.name} ·{" "}
                  {
                    state.legalEntities.find(
                      (entity) => entity.id === b.legalEntityId,
                    )?.name
                  }
                </p>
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
      {visibleBranches.length === 0 && (
        <Empty
          title="Esta marca aún no tiene sucursales"
          text={
            writable
              ? "Crea el primer local para comenzar a operar."
              : "Solicita al propietario que asigne o cree una sucursal."
          }
        />
      )}
      <Modal
        title={
          edit === ""
            ? "Crear sucursal"
            : "Sucursal · " + (state.branches[edit || ""]?.name || "")
        }
        open={edit !== null}
        onClose={() => setEdit(null)}
      >
        {edit !== null && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!writable) return;
              const f = new FormData(e.currentTarget);
              const name = String(f.get("name") || "").trim();
              const brandId = String(f.get("brandId") || "");
              const legalEntityId = String(f.get("legalEntityId") || "");
              const selectedOrganizationId = edit
                ? state.branches[edit]?.organizationId
                : state.brands.find((brand) => brand.id === brandId)
                    ?.organizationId;
              if (
                !selectedOrganizationId ||
                state.legalEntities.find(
                  (entity) => entity.id === legalEntityId,
                )?.organizationId !== selectedOrganizationId
              ) {
                setError(
                  "Selecciona una empresa legal de la misma organización.",
                );
                return;
              }
              if (
                !edit &&
                Object.values(state.branches).some(
                  (b) =>
                    b.brandId === brandId &&
                    b.name.toLowerCase() === name.toLowerCase(),
                )
              ) {
                setError("Ya existe una sucursal con ese nombre en la marca.");
                return;
              }
              const id = edit || `${brandId}-${Date.now()}`;
              update(
                (s) => {
                  if (!edit)
                    s.branches[id] = {
                      id,
                      name,
                      organizationId: s.brands.find((b) => b.id === brandId)!
                        .organizationId,
                      brandId,
                      legalEntityId,
                      products: (
                        Object.values(s.branches).find(
                          (b) => b.brandId === brandId,
                        )?.products || seedProducts
                      ).map((p) => ({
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
                  s.branches[id].address = String(f.get("address"));
                  s.branches[id].hours = String(f.get("hours"));
                  s.branches[id].warehouse = String(f.get("warehouse"));
                  if (edit) s.branches[id].legalEntityId = legalEntityId;
                },
                edit
                  ? "Sucursal actualizada"
                  : "Sucursal creada con caja y bodega",
              );
              setEdit(null);
            }}
          >
            {!edit && (
              <>
                <Field label="Nombre de la sucursal">
                  <input name="name" required minLength={3} />
                </Field>
                <Field label="Marca comercial">
                  <StyledSelect
                    name="brandId"
                    required
                    defaultValue={navigation.selectedBrandId || undefined}
                  >
                    {state.brands
                      .filter(
                        (b) =>
                          b.organizationId === organizationId &&
                          state.assignments.owner.organizationIds.includes(
                            b.organizationId,
                          ),
                      )
                      .map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.name}
                        </option>
                      ))}
                  </StyledSelect>
                </Field>
              </>
            )}
            <Field label="Empresa o contribuyente responsable">
              <StyledSelect
                name="legalEntityId"
                defaultValue={
                  edit
                    ? state.branches[edit]?.legalEntityId
                    : state.legalEntities[0]?.id
                }
                disabled={!writable}
              >
                {state.legalEntities.map((entity) => (
                  <option key={entity.id} value={entity.id}>
                    {entity.name}
                  </option>
                ))}
              </StyledSelect>
            </Field>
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
      <Modal
        title="Crear marca comercial"
        open={createBrand}
        onClose={() => setCreateBrand(false)}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!writable) return;
            const form = new FormData(event.currentTarget);
            const name = String(form.get("name")).trim();
            if (
              state.brands.some(
                (brand) =>
                  brand.organizationId === organizationId &&
                  brand.name.toLowerCase() === name.toLowerCase(),
              )
            )
              return;
            update((next) => {
              next.brands.push({
                id: `marca-${Date.now()}`,
                organizationId,
                name,
              });
            }, "Marca comercial creada");
            setCreateBrand(false);
          }}
        >
          <Field label="Nombre de la marca">
            <input name="name" required minLength={3} />
          </Field>
          <Button className="full">Crear marca</Button>
        </form>
      </Modal>
      <Modal
        title="Agregar empresa o contribuyente"
        open={createEntity}
        onClose={() => setCreateEntity(false)}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!writable) return;
            const form = new FormData(event.currentTarget);
            const name = String(form.get("name")).trim();
            const taxId = String(form.get("taxId")).trim();
            if (
              state.legalEntities.some(
                (entity) =>
                  entity.organizationId === organizationId &&
                  entity.taxId === taxId,
              )
            )
              return;
            update((next) => {
              next.legalEntities.push({
                id: `empresa-${Date.now()}`,
                organizationId,
                name,
                taxId,
              });
            }, "Empresa legal agregada");
            setCreateEntity(false);
          }}
        >
          <Field label="Razón social">
            <input name="name" required minLength={3} />
          </Field>
          <Field label="RUT de demostración">
            <input name="taxId" required minLength={8} />
          </Field>
          <div className="info-banner">
            Datos locales de ejemplo. No se consultan servicios tributarios.
          </div>
          <Button className="full">Agregar empresa</Button>
        </form>
      </Modal>
    </>
  );
}

function Team() {
  const { state, role, branch, navigation, update } = useApp();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const [detailId, setDetailId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [assignmentUserId, setAssignmentUserId] = useState<number | null>(null);
  const [editRole, setEditRole] = useState<Role>("cashier");
  const [editScope, setEditScope] = useState("");
  const [editError, setEditError] = useState("");
  const [name, setName] = useState("");
  const [targetRole, setTargetRole] = useState<Role>("cashier");
  const [branchIds, setBranchIds] = useState<string[]>([]);
  const [formError, setFormError] = useState("");
  const actorId = state.users.find((user) => user.name === roles.find((item) => item.id === role)?.person)?.id;
  const visibleBranches = navigation.scopeBranchIds;
  const managedBranches = visibleBranches.filter((id) =>
    actorId !== undefined && getActiveAssignments(state, actorId).some((assignment) =>
      assignmentCanInScope(state, assignment, "team", id),
    ),
  );
  const visibleMembers = state.users.filter((member) =>
    state.userAssignments.some((a: UserAssignment) =>
      a.userId === member.id && assignmentBranchIds(state, a).some((id) => visibleBranches.includes(id)),
    ),
  );
  const canManageTeam = managedBranches.length > 0;
  const assignableRoles = roles.filter((r) => canManageRole(role, r.id));
  const managedBrandIds = state.brands.filter((brand) => {
    const branches = Object.entries(state.branches).filter(([, item]) => item.brandId === brand.id).map(([id]) => id);
    return branches.length > 0 && branches.every((id) => managedBranches.includes(id));
  }).map((brand) => brand.id);
  const availableScopeIds = targetRole === "generalAdmin" ? managedBrandIds : managedBranches;
  const roleInfo = roles.find((r) => r.id === targetRole);
  const trimmedName = name.trim();
  const branchGroups: MultiSelectGroup[] = targetRole === "generalAdmin"
    ? [{ label: "Marcas comerciales", options: managedBrandIds.map((id) => ({ value: id, label: state.brands.find((brand) => brand.id === id)?.name ?? id })) }]
    : state.brands
    .map((brand) => ({
      label: brand.name,
      options: managedBranches
        .filter((id) => state.branches[id].brandId === brand.id)
        .map((id) => ({ value: id, label: state.branches[id].name })),
    }))
    .filter((group) => group.options.length > 0);
  const branchSummary =
    branchIds
      .map((id) => state.branches[id]?.name ?? state.brands.find((brand) => brand.id === id)?.name)
      .filter(Boolean)
      .join(", ") || "Sin ámbito";
  const initials =
    trimmedName
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "";
  const canSubmit = trimmedName.length >= 3 && branchIds.length > 0 && canManageRole(role, targetRole);
  const editingAssignment = state.userAssignments.find((assignment) => assignment.id === editingId && assignment.active);
  const assignmentMember = state.users.find((member) => member.id === assignmentUserId);
  const detailMember = state.users.find((member) => member.id === detailId);
  const detailAssignments = state.userAssignments.filter((assignment) => assignment.userId === detailId && assignment.active && assignmentBranchIds(state, assignment).some((id) => visibleBranches.includes(id)));
  const activeChangeableAssignments = state.userAssignments.filter((a) => a.userId === detailId && a.active);
  const changeableAssignments = activeChangeableAssignments.length ? activeChangeableAssignments : state.userAssignments.filter((a) => a.userId === detailId);
  const canChangeUser = detailId !== null && actorId !== undefined && changeableAssignments.length > 0 && changeableAssignments.every((a) => canManageUserAssignment(state, actorId, detailId, a.role, a));

  function openForm() {
    setName("");
    setTargetRole((assignableRoles.find((item) => item.id === "cashier")?.id ?? assignableRoles[0]?.id ?? "cashier") as Role);
    setBranchIds(
      managedBranches.includes(branch) ? [branch] : managedBranches.slice(0, 1),
    );
    setFormError("");
    setOpen(true);
  }

  function submitMember(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canManageTeam || actorId === undefined) return;
    if (trimmedName.length < 3) {
      setFormError("Escribe el nombre del integrante (mínimo 3 caracteres).");
      return;
    }
    if (state.users.some((user) => user.name.localeCompare(trimmedName, "es", { sensitivity: "base" }) === 0)) {
      setFormError("Esta persona ya existe. Abre su ficha y agrega una asignación.");
      return;
    }
    if (!branchIds.length) {
      setFormError("Selecciona al menos un ámbito autorizado.");
      return;
    }
    if (!canManageRole(role, targetRole)) {
      setFormError("Tu perfil no puede asignar ese rol.");
      return;
    }
    const allowedSelection = branchIds.filter((id) =>
      availableScopeIds.includes(id),
    );
    if (!allowedSelection.length || allowedSelection.length !== branchIds.length) {
      setFormError("Esas marcas o sucursales no están dentro de tu alcance.");
      return;
    }
    const newUserId = Math.max(0, ...state.users.map((m) => m.id)) + 1;
    const preview = structuredClone(state);
    preview.users.push({ id: newUserId, name: trimmedName, active: true });
    for (const branchId of allowedSelection) {
      const result = addUserAssignment(preview, actorId, newUserId, targetRole, targetRole === "generalAdmin" ? { brandId: branchId } : { branchId });
      if (!result.ok) { setFormError(result.error ?? "No se pudo asignar el alcance."); return; }
    }
    update((s) => {
      s.users.push({
        id: newUserId,
        name: trimmedName,
        active: true,
      });
      allowedSelection.forEach((branchId) => { addUserAssignment(s, actorId, newUserId, targetRole, targetRole === "generalAdmin" ? { brandId: branchId } : { branchId }); });
    }, `Integrante ${trimmedName} agregado sin enviar invitaciones`);
    setOpen(false);
  }

  function openRoleEditor(assignmentId: number) {
    const assignment = state.userAssignments.find((item) => item.id === assignmentId && item.active);
    if (!assignment || actorId === undefined || !canManageUserAssignment(state, actorId, assignment.userId, assignment.role, assignment)) return;
    setAssignmentUserId(assignment.userId);
    setEditingId(assignmentId);
    setEditRole(assignment.role);
    setEditScope(assignment.brandId ?? assignment.branchId ?? "");
    setEditError("");
    setDetailId(null);
  }

  function openAssignmentForm(memberId: number) {
    setAssignmentUserId(memberId);
    setEditingId(null);
    setEditRole(assignableRoles.find((item) => item.id === "cashier")?.id ?? assignableRoles[0]?.id ?? "cashier");
    setEditScope(managedBranches[0] ?? "");
    setEditError("");
    setDetailId(null);
  }

  function saveRole(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (actorId === undefined || assignmentUserId === null) return;
    const scope = editRole === "generalAdmin" ? { brandId: editScope } : { branchId: editScope };
    const preview = structuredClone(state);
    const result = editingId === null
      ? addUserAssignment(preview, actorId, assignmentUserId, editRole, scope)
      : editUserAssignment(preview, actorId, editingId, editRole, scope);
    if (!result.ok) { setEditError(result.error ?? "No se pudo guardar la asignación."); return; }
    update((next) => {
      if (editingId === null) addUserAssignment(next, actorId, assignmentUserId, editRole, scope);
      else editUserAssignment(next, actorId, editingId, editRole, scope);
    }, `Asignación de ${assignmentMember?.name ?? "integrante"} guardada`);
    setEditingId(null);
    setAssignmentUserId(null);
    setDetailId(assignmentUserId);
  }

  return (
    <>
      <Heading
        title="Equipo y permisos"
        description="Las herramientas correctas para cada persona."
      >
        {canManageTeam && (
          <Button onClick={openForm}>
            <Plus size={16} /> Agregar integrante
          </Button>
        )}
      </Heading>
      <div className="info-banner">
        <ShieldCheck size={17} />{" "}
        {canManageTeam
          ? "Puedes gestionar asignaciones individuales dentro de tu alcance. Las cuentas son ficticias y no se envían invitaciones."
          : "Consulta de tu equipo asignado. No puedes asignar roles superiores ni cambiar permisos."}
      </div>
      <section className="panel">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Integrante</th>
                <th>Rol</th>
                <th>Sucursales en este ámbito</th>
                <th>Estado</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {visibleMembers.map((p) => {
                const assignments = state.userAssignments.filter(
                  (a: UserAssignment) =>
                    a.userId === p.id && a.active && assignmentBranchIds(state, a).some((id) => visibleBranches.includes(id)),
                );
                return (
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
                    <td>
                      {assignments
                        .map((a: UserAssignment) =>
                          roles.find((r) => r.id === a.role)?.short,
                        )
                        .join(", ")}
                    </td>
                    <td>
                      {assignments
                        .map((a: UserAssignment) => {
                          return a.brandId
                            ? state.brands.find((brand) => brand.id === a.brandId)?.name ?? a.brandId
                            : a.organizationId
                              ? state.organizations.find((organization) => organization.id === a.organizationId)?.name ?? a.organizationId
                              : state.branches[a.branchId ?? ""]?.name ?? a.branchId ?? "";
                        })
                        .join(", ")}
                    </td>
                    <td>
                      <Tag tone={p.active ? "green" : ""}>
                        {p.active ? "Activo" : "Inactivo"}
                      </Tag>
                    </td>
                    <td>
                      <Button size="sm" variant="outline" onClick={() => setDetailId(p.id)}>Ver asignaciones</Button>
                    </td>
                  </tr>
                );
              })}
              {visibleMembers.length === 0 && <tr><td colSpan={5}><Empty title="Aún no hay integrantes en este ámbito" text="Agrega una persona o cambia a una marca o sucursal con equipo asignado." /></td></tr>}
            </tbody>
          </table>
        </div>
      </section>
      <Modal
        title="Agregar integrante"
        description="Asigna un rol y las marcas o sucursales donde podrá operar. Cuenta ficticia: no se envía invitación."
        open={open}
        onClose={() => setOpen(false)}
      >
        <form className="member-form" onSubmit={submitMember}>
          <section className="form-block">
            <div className="form-block-heading">
              <span className="form-step">1</span>
              <div>
                <strong>Persona</strong>
                <small>Solo se usa en esta demostración</small>
              </div>
            </div>
            <Field label="Nombre y apellido">
              <input
                name="name"
                required
                minLength={3}
                autoComplete="off"
                placeholder="Ej.: Camila Rojas"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </Field>
          </section>
          <section className="form-block">
            <div className="form-block-heading">
              <span className="form-step">2</span>
              <div>
                <strong>Rol y alcance</strong>
                <small>Define qué puede hacer en el almacén</small>
              </div>
            </div>
            <Field label="Rol">
              <StyledSelect
                name="role"
                aria-label="Rol del integrante"
                value={targetRole}
                onChange={(event) => { const nextRole = event.target.value as Role; setTargetRole(nextRole); setBranchIds(nextRole === "generalAdmin" ? managedBrandIds.slice(0, 1) : managedBranches.slice(0, 1)); setFormError(""); }}
              >
                {assignableRoles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </StyledSelect>
            </Field>
            {roleInfo && (
              <p className="field-help">
                <strong>{roleInfo.short}</strong> · {roleInfo.teamHint}
              </p>
            )}
            <p className="field-help muted">
              Solo puedes asignar roles por debajo del tuyo; la matriz de
              permisos se mantiene.
            </p>
          </section>
          <section className="form-block">
            <div className="form-block-heading">
              <span className="form-step">3</span>
              <div>
                <strong>{targetRole === "generalAdmin" ? "Marcas autorizadas" : "Sucursales autorizadas"}</strong>
                <small>Verá solo los ámbitos marcados</small>
              </div>
            </div>
            {availableScopeIds.length > 1 ? (
              <MultiSelect
                groups={branchGroups}
                value={branchIds}
                onChange={(next) => {
                  setBranchIds(next);
                  if (next.length) setFormError("");
                }}
                label={targetRole === "generalAdmin" ? "Marcas autorizadas" : "Sucursales autorizadas"}
                placeholder={targetRole === "generalAdmin" ? "Seleccionar marcas" : "Seleccionar sucursales"}
              />
            ) : (
              <div className="member-branch-single">
                <Store size={16} />
                <div>
                  <strong>{branchSummary}</strong>
                  <small>Único ámbito en tu alcance</small>
                </div>
              </div>
            )}
            {branchIds.length === 0 && (
              <p className="field-help warn">
                Selecciona al menos un ámbito.
              </p>
            )}
          </section>
          <div className="member-footer">
            <div className="member-summary" aria-live="polite">
              <span className="avatar">
                {initials || <Users size={16} aria-hidden="true" />}
              </span>
              <div>
                <small>SE AGREGARÁ AL EQUIPO</small>
                <strong>{trimmedName || "Nombre del integrante"}</strong>
                <span>
                  {roleInfo?.short || "Rol sin definir"} · {branchSummary}
                </span>
              </div>
            </div>
            {formError && (
              <p className="error member-error" role="alert">
                {formError}
              </p>
            )}
            <div className="member-buttons">
              <Button
                variant="outline"
                type="button"
                onClick={() => setOpen(false)}
              >
                Cancelar
              </Button>
              <Button disabled={!canSubmit}>Agregar integrante</Button>
            </div>
          </div>
        </form>
      </Modal>
      <Modal title={detailMember ? `Asignaciones de ${detailMember.name}` : "Asignaciones"} description="Cada función tiene su propio rol y alcance. Los cambios quedan en el historial local." open={detailId !== null} onClose={() => setDetailId(null)}>
        {detailMember && <div className="member-form">
          <div className="member-summary"><span className="avatar">{detailMember.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2)}</span><div><small>INTEGRANTE</small><strong>{detailMember.name}</strong><span>{detailMember.active ? "Cuenta activa" : "Cuenta desactivada"}</span></div></div>
          {detailAssignments.map((assignment) => {
            const canEdit = actorId !== undefined && canManageUserAssignment(state, actorId, assignment.userId, assignment.role, assignment);
            const scopeName = assignment.brandId ? state.brands.find((b) => b.id === assignment.brandId)?.name : assignment.organizationId ? state.organizations.find((organization) => organization.id === assignment.organizationId)?.name : state.branches[assignment.branchId ?? ""]?.name;
            return <section className="form-block" key={assignment.id}>
              <div className="form-block-heading"><span className="form-step"><ShieldCheck size={15} /></span><div><strong>{roles.find((r) => r.id === assignment.role)?.name}</strong><small>{assignment.organizationId ? "Organización" : assignment.brandId ? "Marca comercial" : "Sucursal"} · {scopeName ?? "Sin nombre"}</small></div></div>
              {canEdit && <div className="member-buttons"><Button type="button" size="sm" variant="outline" onClick={() => openRoleEditor(assignment.id)}>Editar rol o alcance</Button><Button type="button" size="sm" variant="ghost" onClick={() => { if (actorId === undefined) return; const preview = structuredClone(state); const result = revokeUserAssignment(preview, actorId, assignment.id); if (!result.ok) { setEditError(result.error ?? "No se pudo revocar."); return; } update((next) => { revokeUserAssignment(next, actorId, assignment.id); }, `Asignación de ${detailMember.name} revocada`); }}>Revocar asignación</Button></div>}
            </section>;
          })}
          {detailAssignments.length === 0 && <p className="field-help">Esta persona no tiene asignaciones activas en este ámbito.</p>}
          {editError && <p className="error" role="alert">{editError}</p>}
          {actorId !== undefined && detailMember.active && actorId !== detailMember.id && managedBranches.some((id) => assignableRoles.some((item) => canManageUserAssignment(state, actorId, detailMember.id, item.id, { branchId: id }))) && <Button type="button" variant="outline" onClick={() => openAssignmentForm(detailMember.id)}><Plus size={16} /> Agregar asignación</Button>}
          {canChangeUser && <Button type="button" variant="ghost" onClick={() => setSelected(detailMember.id)}>{detailMember.active ? "Desactivar persona" : "Reactivar persona"}</Button>}
        </div>}
      </Modal>
      <Modal
        title={editingId === null ? "Agregar asignación" : "Editar asignación"}
        description="Selecciona una función y el ámbito concreto de esta persona."
        open={assignmentUserId !== null}
        onClose={() => { setAssignmentUserId(null); setEditingId(null); }}
      >
        {assignmentMember && <form className="member-form" onSubmit={saveRole}>
          <div className="member-summary">
            <span className="avatar">{assignmentMember.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2)}</span>
            <div><small>INTEGRANTE</small><strong>{assignmentMember.name}</strong></div>
          </div>
          <section className="form-block">
            <div className="form-block-heading"><span className="form-step">1</span><div><strong>Nuevo rol</strong><small>Solo se muestran roles que puedes asignar</small></div></div>
            <Field label="Rol del integrante">
              <StyledSelect aria-label="Rol de la asignación" value={editRole} onChange={(event) => { const nextRole = event.target.value as Role; setEditRole(nextRole); setEditScope(nextRole === "generalAdmin" ? state.brands.find((brand) => managedBranches.some((id) => state.branches[id].brandId === brand.id))?.id ?? "" : managedBranches[0] ?? ""); setEditError(""); }}>
                {assignableRoles.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
              </StyledSelect>
            </Field>
            <p className="field-help"><strong>{roles.find((item) => item.id === editRole)?.short}</strong> · {roles.find((item) => item.id === editRole)?.teamHint}</p>
            <Field label={editRole === "generalAdmin" ? "Marca comercial asignada" : "Sucursal asignada"}>
              <StyledSelect aria-label="Alcance de la asignación" value={editScope} onChange={(event) => { setEditScope(event.target.value); setEditError(""); }}>
                <option value="">Seleccionar alcance</option>
                {editRole === "generalAdmin" ? state.brands.filter((brand) => Object.entries(state.branches).filter(([, b]) => b.brandId === brand.id).every(([id]) => managedBranches.includes(id))).map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>) : managedBranches.map((id) => <option key={id} value={id}>{state.branches[id].name}</option>)}
              </StyledSelect>
            </Field>
          </section>
          <p className="field-help muted">Este cambio afecta solo esta asignación. Las tarjetas de acceso de la demostración son perfiles fijos.</p>
          {editError && <p className="error member-error" role="alert">{editError}</p>}
          <div className="member-buttons">
            <Button type="button" variant="outline" onClick={() => { setDetailId(assignmentUserId); setAssignmentUserId(null); setEditingId(null); }}>Cancelar</Button>
            <Button disabled={!editScope || (editingId !== null && editRole === editingAssignment?.role && editScope === (editingAssignment?.brandId ?? editingAssignment?.branchId))}>Guardar asignación</Button>
          </div>
        </form>}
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
              const member = state.users.find((item) => item.id === selected);
              if (!member || !canManageTeam || actorId === undefined) return;
              const preview = structuredClone(state);
              const result = setUserActive(preview, actorId, member.id, !member.active);
              if (!result.ok) { setEditError(result.error ?? "No se pudo cambiar el estado."); setSelected(null); return; }
              update((s) => { setUserActive(s, actorId, member.id, !member.active); }, `Estado de ${member.name} actualizado`);
              setSelected(null);
            }}
          >
            Confirmar cambio
          </Button>
        </div>
      </Modal>
      <DelegationsPanel state={state} actorId={actorId} update={update} />
    </>
  );
}
function DelegationsPanel({
  state,
  actorId,
  update,
}: {
  state: State;
  actorId?: number;
  update: (fn: (s: State) => void, message: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [granteeId, setGranteeId] = useState<number | null>(null);
  const [action, setAction] = useState<string>("approve");
  const [scopeType, setScopeType] = useState<Delegation["scopeType"]>("branch");
  const [scopeId, setScopeId] = useState<string>("");
  const [error, setError] = useState("");
  const [grantError, setGrantError] = useState("");
  const activeUsers = state.users.filter((u) => u.active);
  const relevantDelegations = state.delegations.filter((d) => d.grantedBy === actorId);
  return (
    <section className="panel section-space">
      <div className="panel-heading">
        <h2>Delegaciones de permisos</h2>
        <p>
          Concede permisos limitados a otro usuario para una acción y alcance
          definidos. Solo puedes delegar lo que tú mismo puedes hacer.
        </p>
      </div>
      <div className="table-toolbar">
        <Button disabled={actorId === undefined} onClick={() => setOpen(true)}>Conceder delegación</Button>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Otorgante</th>
              <th>Beneficiario</th>
              <th>Acción</th>
              <th>Alcance</th>
              <th>Concedida</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {relevantDelegations.map((d) => {
              const g = state.users.find((u) => u.id === d.grantedBy);
              const r = state.users.find((u) => u.id === d.grantedToUserId);
              const scopeLabel =
                d.scopeType === "branch"
                  ? state.branches[d.scopeId]?.name ?? d.scopeId
                  : d.scopeType === "brand"
                    ? state.brands.find((b) => b.id === d.scopeId)?.name ??
                      d.scopeId
                    : state.organizations.find((o) => o.id === d.scopeId)?.name ??
                      d.scopeId;
              return (
                <tr key={d.id}>
                  <td>{g?.name ?? "Desconocido"}</td>
                  <td>{r?.name ?? "Desconocido"}</td>
                  <td>{d.action}</td>
                  <td>{scopeLabel}</td>
                  <td>{new Date(d.grantedAt).toLocaleDateString("es-CL")}</td>
                  <td>
                    {actorId !== undefined && !d.revokedAt && canGrantDelegation(state, actorId, d.action, d.scopeType, d.scopeId) ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const preview = structuredClone(state);
                          const result = revokeDelegation(preview, actorId, d.id);
                          if (!result.ok) { setError(result.error ?? "No se pudo revocar."); return; }
                          update((s) => { revokeDelegation(s, actorId, d.id); }, "Delegación revocada");
                          setError("");
                        }}
                      >
                        Revocar
                      </Button>
                    ) : (
                      <span className="muted">{d.revokedAt ? "Revocada" : "Sin autoridad"}</span>
                    )}
                  </td>
                </tr>
              );
            })}
            {relevantDelegations.length === 0 && (
              <tr>
                <td colSpan={6}>
                  <Empty title="Sin delegaciones activas" text="No hay delegaciones de permisos vigentes." />
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Modal
        title="Conceder delegación"
        open={open}
        onClose={() => setOpen(false)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (actorId === undefined || !granteeId) return;
            const grantorUser = state.users.find((u) => u.id === actorId);
            if (!grantorUser || !grantorUser.active) {
              setGrantError("El otorgante no existe o está inactivo.");
              return;
            }
            const preview = structuredClone(state);
            const grantResult = grantDelegation(
                preview,
                actorId,
                granteeId,
                action,
                scopeType,
                scopeId,
              );
            if (grantResult.ok) {
              update((s) => { grantDelegation(s, actorId, granteeId, action, scopeType, scopeId); }, "Delegación concedida");
              setOpen(false);
              setGrantError("");
            } else {
              setGrantError(grantResult.error || "No se pudo conceder la delegación.");
            }
          }}
        >
          <p className="field-help">Otorgante: {state.users.find((user) => user.id === actorId)?.name ?? "Sin perfil asignado"}</p>
          <Field label="Beneficiario">
            <StyledSelect
              value={granteeId ?? ""}
              onChange={(e) => setGranteeId(Number(e.target.value))}
            >
              <option value="">Seleccionar beneficiario</option>
              {activeUsers.map((u) => {
                const userRoles = getActiveAssignments(state, u.id)
                  .map((a) => roles.find((r) => r.id === a.role)?.short)
                  .filter(Boolean)
                  .join(", ");
                return (
                  <option key={u.id} value={u.id}>
                    {u.name} ({userRoles || "sin rol"})
                  </option>
                );
              })}
            </StyledSelect>
          </Field>
          <Field label="Acción">
            <StyledSelect value={action} onChange={(e) => setAction(e.target.value)}>
              <option value="approve">Aprobar solicitudes</option>
              <option value="catalog">Gestionar catálogo</option>
              <option value="stock">Gestionar stock</option>
              <option value="cash">Operar caja</option>
              <option value="team">Gestionar equipo</option>
              <option value="settings">Gestión de configuración</option>
            </StyledSelect>
          </Field>
          <Field label="Tipo de alcance">
            <StyledSelect
              value={scopeType}
              onChange={(e) => setScopeType(e.target.value as Delegation["scopeType"])}
            >
              <option value="branch">Sucursal</option>
              <option value="brand">Marca comercial</option>
              <option value="organization">Organización</option>
            </StyledSelect>
          </Field>
          <Field label="Identificador del alcance">
            <StyledSelect value={scopeId} onChange={(e) => setScopeId(e.target.value)}>
              <option value="">Seleccionar</option>
              {scopeType === "branch" &&
                Object.entries(state.branches).map(([id, b]) => (
                  <option key={id} value={id}>{b.name}</option>
                ))}
              {scopeType === "brand" &&
                state.brands.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              {scopeType === "organization" &&
                state.organizations.map((o) => (
                  <option key={o.id} value={o.id}>{o.name}</option>
                ))}
            </StyledSelect>
          </Field>
          {grantError && <p className="error" role="alert">{grantError}</p>}
          <div className="modal-actions">
            <Button variant="outline" type="button" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Conceder</Button>
          </div>
        </form>
      </Modal>
      {error && <p className="error" role="alert">{error}</p>}
    </section>
  );
}
function SettingsPage() {
  const { state, role, branch, update } = useApp();
  const [tab, setTab] = useState("General");
  const [saved, setSaved] = useState(false);
  const editable = role === "owner";
  const activeBranch = state.branches[branch];
  const brand = state.brands.find((item) => item.id === activeBranch.brandId);
  const organization = state.organizations.find((item) => item.id === activeBranch.organizationId);
  const settings = state.settingsByOrganization[activeBranch.organizationId];
  const settingTabs = [
    { id: "General", detail: "Identidad y avisos", icon: SlidersHorizontal },
    { id: "Documentos y pagos", detail: "Comprobantes y cobros", icon: ReceiptText },
    { id: "Integraciones", detail: "Servicios simulados", icon: Globe },
    ...(editable ? [{ id: "Bitácora", detail: "Cambios registrados", icon: ShieldCheck }] : []),
  ];
  return (
    <>
      <Heading
        title="Configuración"
        description={`Ajustes visibles para ${brand?.name} y ${organization?.name}.`}
      ><Tag tone={editable ? "green" : ""}>{editable ? "Puedes editar" : "Acceso de consulta"}</Tag></Heading>
      <section className="settings-summary panel">
        <span className="settings-summary-icon"><Settings size={22} /></span>
        <div><small>CONTEXTO DE CONFIGURACIÓN</small><h2>{brand?.name}</h2><p>{organization?.name} · {activeBranch.name}</p></div>
        <span className="settings-summary-access"><ShieldCheck size={16} /> {editable ? "Edición autorizada" : "Solo lectura"}</span>
      </section>
      <section className="panel settings-panel">
        <div className="settings-tabs" role="tablist" aria-label="Secciones de configuración">
          {settingTabs.map((item) => {
            const Icon = item.icon;
            return <button type="button" role="tab" aria-selected={tab === item.id} key={item.id} className={tab === item.id ? "active" : ""} onClick={() => { setTab(item.id); setSaved(false); }}>
              <Icon size={19} /><span><strong>{item.id}</strong><small>{item.detail}</small></span>
            </button>;
          })}
        </div>
        <div className="settings-inner" role="tabpanel">
          {tab === "General" ? (
            <form
              onChange={() => setSaved(false)}
              onSubmit={(e) => {
                e.preventDefault();
                if (!editable) return;
                const f = new FormData(e.currentTarget);
                update((s) => {
                  const brand = s.brands.find(
                    (item) => item.id === s.branches[branch].brandId,
                  );
                  if (brand) brand.name = String(f.get("name"));
                  const settings =
                    s.settingsByOrganization[s.branches[branch].organizationId];
                  settings.receipt = String(f.get("receipt"));
                  settings.lowStock = f.get("alerts") === "on";
                }, "Preferencias guardadas");
                setSaved(true);
              }}
            >
              {!editable && <div className="settings-readonly"><ShieldCheck size={19} /><div><strong>Vista de consulta</strong><span>El propietario gestiona estos ajustes. Puedes revisar cómo están configurados para tu ámbito.</span></div></div>}
              <div className="settings-section">
                <div className="settings-section-title"><span><Store size={19} /></span><div><h2>Identidad comercial</h2><p>El nombre que identifica a esta marca en la demostración.</p></div><Tag>Marca</Tag></div>
                {editable ? <Field label="Nombre de la marca"><input name="name" defaultValue={brand?.name} required minLength={3} /></Field> : <div className="settings-value"><small>NOMBRE DE LA MARCA</small><strong>{brand?.name}</strong></div>}
              </div>
              <div className="settings-section">
                <div className="settings-section-title"><span><ReceiptText size={19} /></span><div><h2>Mensaje del comprobante</h2><p>Se muestra en los comprobantes locales de ejemplo.</p></div><Tag>Organización</Tag></div>
                {editable ? <Field label="Texto para el cliente"><textarea name="receipt" defaultValue={settings.receipt} required /></Field> : <div className="settings-value"><small>MENSAJE ACTUAL</small><strong>{settings.receipt}</strong></div>}
              </div>
              <div className="settings-section">
                <div className="settings-section-title"><span><Bell size={19} /></span><div><h2>Avisos de existencias</h2><p>Identifica productos bajo el mínimo en las sucursales autorizadas.</p></div><Tag>Organización</Tag></div>
                {editable ? <label className="settings-toggle"><input name="alerts" type="checkbox" defaultChecked={settings.lowStock} /><span>Mostrar alertas de stock bajo</span><small>{settings.lowStock ? "Activadas actualmente" : "Desactivadas actualmente"}</small></label> : <div className="settings-value"><small>ESTADO ACTUAL</small><strong>{settings.lowStock ? "Alertas activadas" : "Alertas desactivadas"}</strong></div>}
              </div>
              {editable && <div className="settings-actions"><Button>Guardar cambios</Button>{saved && <span role="status"><Check size={16} /> Cambios guardados en esta demostración</span>}</div>}
            </form>
          ) : tab === "Documentos y pagos" ? (
            <>
              <div className="settings-tab-heading"><span><ReceiptText size={20} /></span><div><h2>Documentos y cobros</h2><p>Así se presentan las ventas de ejemplo en la sucursal activa.</p></div></div>
              <div className="settings-service-grid">
                <div className="settings-service">
                  <ReceiptText size={21} />
                  <Tag tone="green">Disponible</Tag>
                  <strong>Comprobante de demostración</strong>
                  <p>Se genera para visualizar una venta. No usa folios reales ni tiene validez tributaria.</p>
                </div>
                <div className="settings-service">
                  <Wallet size={21} />
                  <Tag tone="green">Disponible</Tag>
                  <strong>Medios de cobro</strong>
                  <p>Efectivo, tarjeta, pago mixto y fiado autorizado. Todos los pagos son simulados.</p>
                </div>
              </div>
            </>
          ) : tab === "Integraciones" ? (
            <>
              <div className="settings-tab-heading"><span><Globe size={20} /></span><div><h2>Conexiones de la demostración</h2><p>Estado de los servicios relacionados con esta operación local.</p></div></div>
              <div className="settings-service-list">
              {[
                "Servicio de Impuestos Internos",
                "Terminal de pago",
                "Lector de código de barras",
              ].map((n) => (
                <div className="settings-service-row" key={n}>
                  <Globe />
                  <div>
                    <strong>{n}</strong>
                    <p>
                      {n === "Lector de código de barras"
                        ? "La búsqueda admite códigos escritos."
                        : "No hay credenciales ni conexiones reales."}
                    </p>
                  </div>
                  <Tag>{n === "Lector de código de barras" ? "Entrada manual" : "Sin conexión"}</Tag>
                </div>
              ))}
              </div>
            </>
          ) : (
            <>
              <div className="settings-tab-heading"><span><ShieldCheck size={20} /></span><div><h2>Actividad de la demostración</h2><p>Acciones registradas durante esta sesión local.</p></div></div>
              <div className="settings-audit-list">{state.audit.length ? state.audit.map((a, i) => (
                <div className="activity-row" key={i}><span className="status-dot" />{a}</div>
              )) : <div className="settings-empty">Todavía no hay cambios registrados en esta sesión.</div>}</div>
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
  const canEditPrice = canInScope(state, role, "catalogEditPrice", branch);
  return (
    <Modal title="Editar producto y precio" open={!!product} onClose={onClose}>
      {product && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!canInScope(state, role, "catalog", branch)) return;
            const f = new FormData(e.currentTarget);
            const price = Number(f.get("price")),
              cost = Number(f.get("cost")),
              min = Number(f.get("min"));
            const code = String(f.get("code")).trim();
            if (
              (!canEditPrice && price < 1) ||
              cost < 0 ||
              min < 0 ||
              ![price, cost, min].every(Number.isInteger)
            ) {
              setError("Usa valores enteros válidos en pesos y unidades.");
              return;
            }
            if (
              Object.values(state.branches).some(
                (candidate) =>
                  candidate.brandId === state.branches[branch].brandId &&
                  candidate.products.some(
                    (p) => p.id !== product.id && p.code === code,
                  ),
              )
            ) {
              setError("El código de barras ya está en uso.");
              return;
            }
            update((s) => {
              const p = s.branches[branch].products.find(
                (p) => p.id === product.id,
              )!;
              updateBrandProductIdentity(s, branch, product.id, {
                name: String(f.get("name")).trim(),
                code,
              });
              if (canEditPrice) {
                p.price = price;
                p.cost = cost;
              }
              p.min = min;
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
                disabled={!canEditPrice}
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
                disabled={!canEditPrice}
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
