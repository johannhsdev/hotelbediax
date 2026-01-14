import { Navigate, Outlet } from "react-router";
import { isAuthenticated } from "../../utils/auth";

const PrivateRoute = () => {
  return isAuthenticated() ? <Outlet /> : <Navigate to="/" replace />;
};

export default PrivateRoute;