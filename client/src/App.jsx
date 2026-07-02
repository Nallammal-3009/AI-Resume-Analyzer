import "./App.css";
import { useState } from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Dashboard from "./pages/Dashboard/Dashboard";
import LoadingScreen from "./components/LoadingScreen/LoadingScreen";

function App() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {

  setLoading(true);

  setTimeout(() => {

    setLoading(false);
    setShowDashboard(true);

  }, 2000);

};

  return (
  <>
    {loading ? (
      <LoadingScreen />
    ) : showDashboard ? (
      <Dashboard />
    ) : (
      <>
        <Navbar />
        <Hero onAnalyze={handleAnalyze} />
      </>
    )}
  </>
);
}

export default App;