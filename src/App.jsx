import Header from "./components/Header";
import Intro from "./components/Intro";
import HooksGuide from "./components/HooksGuide";
import Footer from "./components/Footer";
import "./App.css";


function App() {
  return (
    <div className="app">
      <Header />
      <Intro />
      <HooksGuide />
      <Footer />
    </div>
  );
}

export default App;
