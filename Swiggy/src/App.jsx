import { Routes, Route } from "react-router";
import Header from "./components/Header";
import Home from "./pages/Home";
import About from "./pages/About";
import Cart from "./pages/Cart";
import RestaurantMenu from "./pages/RestaurantMenu";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/restaurant/:id" element={<RestaurantMenu />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;