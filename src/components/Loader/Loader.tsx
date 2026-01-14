type LoaderProps = {
  message?: string;
}

const Loader = ({ message = "Cargando..." }: LoaderProps) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-80">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-slate-500"></div>
      <p className="ml-4 text-slate-600 font-semibold text-xl">{message}</p>
    </div>
  );
  
  export default Loader;