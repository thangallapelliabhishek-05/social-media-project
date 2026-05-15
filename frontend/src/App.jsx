import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-24 px-4">
      
      <h1 className="text-6xl font-extrabold text-blue-700 mb-6">
        Welcome to Social Media App 
      </h1>

      <p className="text-gray-600 text-xl max-w-2xl">
        Connect with friends, share posts, chat with people and enjoy a modern social media experience.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          Explore
        </button>

        <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition">
          Get Started
        </button>
      </div>

    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;