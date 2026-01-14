import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { HotelBediaXProvider } from './context/HotelBediaXContext.tsx'
import { AuthProvider } from "./context/AuthContext.tsx";
import { PrimeReactProvider } from "primereact/api";
import { primeReactConfig } from "./primereact.config.ts";
import { setupPrimeLocaleES } from "./config/primeLocale.ts";
import App from './App.tsx'

setupPrimeLocaleES();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrimeReactProvider value={primeReactConfig}>
      <AuthProvider>
        <HotelBediaXProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </HotelBediaXProvider>
      </AuthProvider>
    </PrimeReactProvider>
  </StrictMode>,
)
