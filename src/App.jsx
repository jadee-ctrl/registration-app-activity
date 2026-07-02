import Navbar from "./components/Navbar";
import RegistrationForm from "./components/RegistrationForm";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <RegistrationForm />
      </main>
    </div>
  );
}

export default App;