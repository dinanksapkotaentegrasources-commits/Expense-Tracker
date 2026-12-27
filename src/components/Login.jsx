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
    <main className="flex min-h-screen items-center justify-center bg-[#f7f7fb] px-4 py-8 text-gray-900">
      <section className="w-full max-w-md rounded-2xl bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-violet-700">
          Expense Tracker
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          {isSignUp ? "Create your account" : "Log in to your account"}
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-gray-700">
            Email
            <input
              className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Password
            <input
              className="mt-1.5 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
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
            <p className="text-sm text-violet-700" role="status">
              {message}
            </p>
          )}

          <button
            className="w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? "Please wait..." : isSignUp ? "Sign up" : "Log in"}
          </button>
        </form>

        <button
          className="mt-5 w-full text-sm font-medium text-violet-700 hover:text-violet-800"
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
