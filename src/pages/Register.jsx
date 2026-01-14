import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios"; 

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/auth/register/", {
        username,
        email,
        password,
      });

      navigate("/login");
    } catch (err) {
      console.error(err);

      if (err.response && err.response.data) {
        setError(
          err.response.data.detail || "Erreur lors de l'inscription"
        );
      } else {
        setError("Erreur réseau");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">Register</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-red-500">{error}</p>}

          <input
            type="text"
            placeholder="Username"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
          >
            Créer un compte
          </button>
        </form>

        <p className="text-center mt-4 text-sm text-gray-600">
          Déjà un compte ?{" "}
          <a href="/login" className="text-black font-semibold">
            Se connecter
          </a>
        </p>
      </div>
    </div>
  );
}
