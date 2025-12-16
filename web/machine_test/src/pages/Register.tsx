import { useState } from "react";
import api from "../api/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", { name, email, password }, { responseType: "text" });
      setMsg("Registration successful");
      setTimeout(() => navigate("/"), 1500);
    } catch {
      setMsg("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        {msg && <p className="text-center mb-4">{msg}</p>}

        <input className="w-full mb-3 px-4 py-2 border rounded" placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input className="w-full mb-3 px-4 py-2 border rounded" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full mb-4 px-4 py-2 border rounded" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleRegister} className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Register
        </button>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
