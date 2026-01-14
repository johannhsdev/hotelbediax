import { useRoutes } from "react-router";
import AuthLayout from "../layout/AuthLayout";
import AdminPanelLayout from "../layout/AdminPanelLayout";
import PrivateRoute from "../components/Auth/PrivateRoute";
import SignIn from "../auth/SignIn/SignIn";
import Destionation from "../Admin/Destionation/Destionation";


const SiteRouter = () => {
  return useRoutes([
    {
      element: <AuthLayout />, // rutas de login
      children: [
        { path: "/", element: <SignIn /> },
      ],
    },
    {
      element: <PrivateRoute />,
      children: [
        {
          element: <AdminPanelLayout />,
          children: [
            { path: "/destionations", element: <Destionation /> },
          ],
        },
      ],
    },
  ]);
};

export default SiteRouter;
