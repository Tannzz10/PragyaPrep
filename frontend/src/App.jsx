import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "./Components/Navbar";
import { Slider } from "./Components/slider";
import { Home } from "./Components/home";
import { About } from "./Components/about";
import { Topics } from "./Components/topics";
import { Footer } from "./Components/footer";
import { Dashboard } from "./Components/Dashboard";

const App = () => {
  return (
    <Router>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Slider />
              <Home />
              <About />
              <Topics />
              <Footer />
            </>
          }
        />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default App;