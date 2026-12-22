import "./App.css";
import { Route, Routes } from "react-router-dom";
import { CarritoProvider } from "./components/context/CarritoContext.jsx";
import Layout from "./components/layout/Layout.jsx";
import ChatBot from "./components/chatbot/chatbot.jsx";
import Header from "./components/header/header.jsx";
import Bloques from "./components/bloques/bloques.jsx";
import Mapa from "./components/mapas/mapa.jsx";
import Productos from "./components/productos/productos.jsx";
import Malla from "./components/malla/malla.jsx";
import ContactForm from "./components/form/contactform.jsx";
import Users from "./components/users/users.jsx";
import Envio from "./components/envio/envio.jsx";
import Checkout from "./components/checkout/checkout.jsx";
import Registro from "./components/registro/registro.jsx";
import Login from "./components/login/login.jsx";
import Pedidos from "./components/pedidos/pedidos.jsx";
import AdminDashboard from "./components/adminDashboard/adminDashboard.jsx";
import PagoExitoso from "./components/pagos/pagoExitoso.jsx";
import PagoFallido from "./components/pagos/pagoFallido.jsx";
import PagoPendiente from "./components/pagos/pagoPendiente.jsx";

function App() {
  return (
    <CarritoProvider>
      <ChatBot />
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={
              <>
                <Header />
                <Bloques />
                <Mapa />
              </>
            }
          />

          <Route
            path="/productos"
            element={
              <>
                <Productos />
                <Malla />
              </>
            }
          />

          <Route path="/contacto" element={<ContactForm />} />
          <Route path="/users" element={<Users />} />
          <Route path="/envio" element={<Envio />} />
          <Route path="/checkout" element={<Checkout />} />

          <Route path="/pago-exitoso" element={<PagoExitoso />} />
          <Route path="/success" element={<PagoExitoso />} />

          <Route path="/pago-fallido" element={<PagoFallido />} />
          <Route path="/failure" element={<PagoFallido />} />

          <Route path="/pago-pendiente" element={<PagoPendiente />} />
          <Route path="/pending" element={<PagoPendiente />} />

          <Route path="/registro" element={<Registro />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/pedidos"
            element={
              <>
                <AdminDashboard />
                <Pedidos />
              </>
            }
          />
        </Route>
      </Routes>
    </CarritoProvider>
  );
}

export default App;
