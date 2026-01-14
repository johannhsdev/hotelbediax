import { NavLink } from "react-router";
import { useMemo } from "react";
import LogoutButton from "../../components/Auth/LogoutButton";
import { useAuth } from "../../context/AuthContext";

interface Props {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  toggleSidebar: () => void;
  toggleCollapse: () => void;
}

type RouteItem = {
  id: number;
  path: string;
  name: string;
  icon: string
};

const AdminRouteList: RouteItem[] = [
  { id: 1, path: "/destionations", name: "Destinos", icon: "pi pi-home" },
];

const SideBarPanel = ({ isCollapsed, isMobileOpen, toggleSidebar, toggleCollapse }: Props) => {
  const { user, refreshKey } = useAuth();

  const shouldShowText = isMobileOpen || !isCollapsed;

  const visibleRoutes = useMemo(() => {
    return AdminRouteList;
  }, [user, refreshKey]);

  return (
    <div className="h-full p-6 flex flex-col justify-between bg-white border-r border-slate-200">
      <div>
        {/* Header: Logo / Título + botones */}
        <div className="flex items-center justify-between mb-10">
          {!isCollapsed && (
            <NavLink to="/" className="flex items-center gap-3 text-xl font-bold text-slate-800">
              <span className="inline-block w-8 h-8 rounded bg-slate-900" />
              <span>HotelBediaX</span>
            </NavLink>
          )}

          <div className={`${isCollapsed ? "w-full flex justify-center" : "ml-auto"}`}>
            {/* Móvil: toggle sidebar */}
            <button
              className="text-slate-700 text-xl ml-2 block lg:hidden"
              onClick={toggleSidebar}
              aria-label="Abrir/Cerrar sidebar"
              type="button"
            >
              <i className="pi pi-bars" />
            </button>

            {/* Escritorio: toggle collapse */}
            <button
              className="text-slate-700 text-xl ml-2 hidden lg:block"
              onClick={toggleCollapse}
              aria-label="Colapsar sidebar"
              type="button"
            >
              <i className="pi pi-angle-double-left" />
            </button>
          </div>
        </div>

        {/* Navegación */}
        <nav className="flex flex-col items-start gap-2">
          {visibleRoutes.map(({ id, path, name, icon }) => (
            <div key={id} className="relative group w-full">
              <NavLink
                to={path}
                onClick={() => {
                  if (isMobileOpen) toggleSidebar();
                }}
                className={({ isActive }) =>
                  [
                    "w-full flex items-center gap-4 rounded-lg px-3 py-2 font-semibold transition",
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-700 hover:bg-slate-100",
                    isCollapsed ? "lg:justify-center" : "",
                  ].join(" ")
                }
              >
                <i className={`${icon} text-lg`} />
                {shouldShowText && <span className="inline">{name}</span>}
              </NavLink>

              {/* Tooltip cuando está colapsado (desktop) */}
              {isCollapsed && !isMobileOpen && (
                <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 hidden lg:group-hover:block bg-slate-900 text-white text-sm rounded px-2 py-1 whitespace-nowrap z-50 shadow">
                  {name}
                </span>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Logout */}
      <div className="mt-auto">
        <LogoutButton isCollapsed={isCollapsed} isMobileOpen={isMobileOpen} />
      </div>
    </div>
  );
};

export default SideBarPanel;
