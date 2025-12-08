import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Shop from "./pages/Shop";
import JournalItem from "./pages/JournalItem";
import Events from "./pages/Events";
import Journal from "./pages/Journal";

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
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:id" element={<JournalItem />} />
            <Route path="/journal?filter=event" element={<Events />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
