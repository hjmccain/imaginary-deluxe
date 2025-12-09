import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Shop from "./pages/Shop";
import ShopItem from "./pages/ShopItem";
import Cart from "./pages/Cart";
import JournalItem from "./pages/JournalItem";
import Events from "./pages/Events";
import Journal from "./pages/Journal";

const App: React.FC = () => {
  return (
    <HashRouter>
      <CartProvider>
        <div className="min-h-screen bg-white text-zinc-900 flex flex-col font-sans">
          <Navbar />
          <main className="grow">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/about" element={<About />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:id" element={<ShopItem />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="/journal/:id" element={<JournalItem />} />
              <Route path="/journal?filter=event" element={<Events />} />
            </Routes>
          </main>
        </div>
      </CartProvider>
    </HashRouter>
  );
};

export default App;
