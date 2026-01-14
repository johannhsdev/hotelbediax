import { useEffect, useState } from "react";
import SiteRouter from "./routes/SiteRouter";
import LoadingScreen from "./components/LoadingScreen/LoadingScreen";
import "./css/Index.css";

// importing prime react styles
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import 'primeicons/primeicons.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? <LoadingScreen /> : <SiteRouter />}
    </>
  );
}

export default App;
