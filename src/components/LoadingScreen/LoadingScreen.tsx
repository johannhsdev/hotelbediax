import loadingImg from "../../assets/react.svg";

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-700">
      <img
        src={loadingImg}
        alt="Cargando..."
        className="h-24 w-24 animate-ping"
      />
    </div>
  );
};

export default LoadingScreen;
