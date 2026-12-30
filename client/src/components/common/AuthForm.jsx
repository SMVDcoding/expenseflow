import { useState } from "react";
import { Link, Navigate } from "react-router";
import { useAuth } from "../../context/AuthContext";

const inputStyle = "w-full rounded-lg border border-slate-300 px-3 py-2";

export default function AuthForm({ isRegister }) {
  const { user, login, register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await (isRegister ? register(form) : login(form));
    } catch (err) {
      setError(err.response?.data?.message || "Cannot reach the server");
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow-lg"
      >
        <h1 className="text-2xl font-bold">
          {isRegister ? "Create account" : "Welcome back"}
        </h1>
        {isRegister && (
          <input
            name="name"
            placeholder="Name"
            aria-label="Name"
            required
            maxLength={50}
            value={form.name}
            onChange={handleChange}
            className={inputStyle}
          />
        )}
        <input
          name="email"
          type="email"
          placeholder="Email"
          aria-label="Email"
          required
          value={form.email}
          onChange={handleChange}
          className={inputStyle}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          aria-label="Password"
          required
          minLength={8}
          value={form.password}
          onChange={handleChange}
          className={inputStyle}
        />
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button
          disabled={busy}
          className="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white disabled:opacity-60"
        >
          {busy ? "Please wait..." : isRegister ? "Register" : "Log in"}
        </button>
        <Link
          to={isRegister ? "/login" : "/register"}
          className="block text-center text-sm text-indigo-600"
        >
          {isRegister
            ? "Already have an account? Log in"
            : "New here? Create an account"}
        </Link>
      </form>
    </main>
  );
}
