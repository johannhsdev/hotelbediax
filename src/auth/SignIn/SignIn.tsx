import Login from "../../components/Login/Login";

const SignIn = () => {
  return (
    <div className="min-h-svh w-max-full bg-red-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200">
          {/* Brand */}
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 h-11 w-11 rounded-2xl bg-slate-900" />
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              HotelBediaX
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Accede a tu panel de administración
            </p>
          </div>

          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Iniciar sesión
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ingresa tus credenciales para continuar.
            </p>
          </div>

          <Login />

          <div className="mt-8 text-center text-xs text-slate-500">
            <p>HotelBediaX © 2026</p>
            <p className="mt-1 font-semibold text-slate-700">
              Todos los derechos reservados
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
