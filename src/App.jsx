import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/Home/Home";
import { FoodDetail } from "./pages/FoodDetail/FoodDetail";
import { Navbar } from "./components/Navbar/Navbar";
import { Cart } from "./pages/Cart/Cart";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar siempre visible */}

      <Navbar />

      {/* Definición de rutas */}
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/food/:id" element={<FoodDetail />}></Route>
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
