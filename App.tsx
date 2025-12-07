import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Shop from "./pages/Shop";
import Grid from "./pages/Grid";
import GridItem from "./pages/GridItem";
import Events from "./pages/Events";

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-white text-zinc-900 flex flex-col font-sans">
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/about" element={<About />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/grid" element={<Grid />} />
            <Route path="/grid/:id" element={<GridItem />} />
            <Route path="/events" element={<Events />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
