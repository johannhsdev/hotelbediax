import { useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { logoutUser } from "../../services/AuthService";

interface Props {
  isCollapsed: boolean;
  isMobileOpen: boolean;
}

const LogoutButton = ({ isCollapsed, isMobileOpen }: Props) => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    } finally {
      logout();
      navigate("/");
    }
  };

  const showText = isMobileOpen || (!isMobileOpen && !isCollapsed);

  return (
    <div className="relative group w-full">
      <button
        type="button"
        onClick={handleLogout}
        className="w-full flex items-center gap-4 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100 hover:text-red-600 font-semibold transition cursor-pointer"
      >
        <i
          className={`pi pi-sign-out text-lg transition ${
            isCollapsed ? "lg:text-lg" : "lg:text-xl"
          }`}
        />
        {showText && <span className="inline">Cerrar sesión</span>}
      </button>

      {isCollapsed && !isMobileOpen && (
        <span className="absolute left-full top-1/2 -translate-y-1/2 ml-2 hidden lg:group-hover:block bg-red-600 text-white text-sm rounded px-2 py-1 whitespace-nowrap z-50 shadow">
          Cerrar sesión
        </span>
      )}
    </div>
  );
};

export default LogoutButton;
