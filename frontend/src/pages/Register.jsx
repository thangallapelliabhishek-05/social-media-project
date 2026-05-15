import { useState } from "react";
import API from "../services/api";

function Register() {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {

    console.log("Button Clicked");

    try {

      const response = await API.post("/register", {
        username,
        email,
        password,
      });

      console.log(response.data);

      alert("Registration Successful");

    } catch (error) {

      console.log(error);

      alert("Registration Failed");

    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-xl w-96">

        <h2 className="text-4xl font-bold text-center text-purple-600 mb-6">
          Register
        </h2>

        <input
          type="text"
          placeholder="Enter Username"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border p-3 rounded-lg mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full border p-3 rounded-lg mb-6"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-purple-600 text-white py-3 rounded-lg"
        >
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;