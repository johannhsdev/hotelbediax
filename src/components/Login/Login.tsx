import { useLogin } from "../../hooks/useLogin";
import Loader from "../Loader/Loader";
import PasswordInput from "../PasswordInput/PasswordInput";

const Login = () => {
  const { form, errors, isLoading, handleChange, handleSubmit } = useLogin();

  return (
    <>
      {isLoading && <Loader message="Iniciando sesión..." />}

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {errors.general && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2">
            <p className="text-red-700 text-sm text-center">{errors.general}</p>
          </div>
        )}

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">Correo</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="admin@admin.com"
            autoComplete="email"
            className={`w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition
              ${
                errors.email
                  ? "border-red-400 focus:ring-2 focus:ring-red-200"
                  : "border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
              }`}
          />
          {errors.email && <p className="text-red-600 text-xs">{errors.email}</p>}
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-slate-700">Contraseña</label>
          <PasswordInput
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            error={!!errors.password}
            disabled={isLoading}
          />
          {errors.password && (
            <p className="text-red-600 text-xs">{errors.password}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className={`mt-2 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition cursor-pointer
            ${
              isLoading
                ? "cursor-not-allowed bg-slate-400"
                : "bg-slate-900 hover:bg-slate-800 active:bg-slate-950"
            }`}
        >
          {isLoading ? (
            <>
              <i className="pi pi-spin pi-spinner text-sm" />
              Ingresando...
            </>
          ) : (
            "Ingresar"
          )}
        </button>
      </form>
    </>
  );
};

export default Login;
