import { useState } from "react";

interface PasswordInputProps {
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
}

const PasswordInput = ({
  name,
  value,
  onChange,
  placeholder = "Contraseña",
  disabled = false,
  error = false,
}: PasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full">
      <input
        name={name}
        type={showPassword ? "text" : "password"}
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder={placeholder}
        autoComplete="current-password"
        className={`w-full rounded-lg border bg-white px-3 py-2.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition
          ${
            error
              ? "border-red-400 focus:ring-2 focus:ring-red-200"
              : "border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-200"
          } ${disabled ? "bg-slate-100 cursor-not-allowed" : ""}`}
      />

      <button
        type="button"
        onClick={() => setShowPassword((p) => !p)}
        className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-800"
        aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
        disabled={disabled}
      >
        <i className={`pi ${showPassword ? "pi-eye-slash" : "pi-eye"}`} />
      </button>
    </div>
  );
};

export default PasswordInput;
