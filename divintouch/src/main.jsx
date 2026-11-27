import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// style
import 'bootstrap/dist/css/bootstrap.min.css';
import "@/style/global.css";
// redux and store
import { Provider } from "react-redux";
import { persistor, store } from "@/store";
import { PersistGate } from "redux-persist/integration/react";
import AppRouter from "@/routes/AppRouter";
import './index.css'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppRouter />
      </PersistGate>
    </Provider>
  </StrictMode>

)
