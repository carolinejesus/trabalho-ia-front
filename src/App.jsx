import { BrowserRouter, Routes, Route } from "react-router-dom";
import Inicio from "./pages/PaginaInicial";
import Segunda from "./pages/PaginaRecepcao";
import Terceira from "./pages/InsercaoRota";

function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/telaRecepcao" element={<Segunda />} />
          <Route path="/telaPrincipal" element={<Terceira />} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;