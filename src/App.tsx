import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Accueil from "./components/Accueil/Accueil";
import Destinations from "./components/Destinations/Destinations";
import Apropos from "./components/Apropos/Apropos";
import Contact from "./components/Contact/Contact";
import Reservation from "./components/Reservation/Reservation";
import Login from "./components/Login/Login";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div>
      {/* Le Header reste toujours visible */}
      <Header />q

      {/* Déclaration des routes */}
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      {/* Le Footer reste toujours visible */}
      <Footer />
    </div>
  );
}

export default App;
