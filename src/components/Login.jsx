import { useState } from "react";
import { supabase } from "../supabaseClient";

function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const result = isSignUp
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);

    if (result.error) {
      setError(result.error.message);
      return;
    }

    if (isSignUp && !result.data.session) {
      setMessage("Check your email to confirm your account.");
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#121212] px-4 py-8 text-white">
      <section className="w-full max-w-md rounded-2xl bg-[#1c1c1e] p-6 shadow-xl shadow-black/20 sm:p-8">
        <img
          src="/logo.png"
          alt="Expense Tracker logo"
          className="mx-auto mb-4 h-16 w-16 rounded-xl object-cover"
        />
        <h1 className="text-2xl font-bold text-teal-300">
          Expense Tracker
        </h1>
        <p className="mt-2 text-sm text-gray-400">
          {isSignUp ? "Create your account" : "Log in to your account"}
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-gray-300">
            Email
            <input
              className="mt-1.5 w-full rounded-xl border border-gray-700 bg-[#121212] px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label className="block text-sm font-medium text-gray-300">
            Password
            <input
              className="mt-1.5 w-full rounded-xl border border-gray-700 bg-[#121212] px-4 py-3 text-white outline-none placeholder:text-gray-600 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}
          {message && (
            <p className="text-sm text-teal-300" role="status">
              {message}
            </p>
          )}

          <button
            className="w-full rounded-xl bg-teal-400 px-4 py-3 font-semibold text-gray-950 transition hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? "Please wait..." : isSignUp ? "Sign up" : "Log in"}
          </button>
        </form>

        <button
          className="mt-5 w-full text-sm font-medium text-teal-300 hover:text-teal-200"
          type="button"
          onClick={() => {
            setIsSignUp((current) => !current);
            setError("");
            setMessage("");
          }}
        >
          {isSignUp
            ? "Already have an account? Log in"
            : "New here? Sign up"}
        </button>
      </section>
    </main>
  );
}

export default Login;
