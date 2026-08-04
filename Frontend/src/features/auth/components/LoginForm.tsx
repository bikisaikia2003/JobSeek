import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../../../components/ui/Button";
import { loginUser } from "../services/authService";

export default function LoginForm() {
  const navigate = useNavigate();

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /**
   * Handle login form submission.
   */
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await loginUser({
        email,
        password,
      });

      // Save user information
      localStorage.setItem("userId", response.user_id);

      console.log(response);

      // alert("Login Successful!");
      localStorage.setItem("userId", response.user_id);

      navigate("/dashboard");

      // Later we'll navigate to the dashboard
      // navigate("/dashboard");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-50 bg-white rounded-xl shadow-lg p-8"
    >
      <h2 className="text-3xl font-bold text-center mb-8">Welcome Back</h2>

      {/* Email */}
      <div className="mb-5">
        <label className="block mb-2 font-medium">Email</label>

        <input
          type="email"
          className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      {/* Password */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">Password</label>

        <input
          type="password"
          className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {/* Error */}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Login Button */}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Signing In..." : "Login"}
      </Button>

      {/* Register Link */}
      <p className="text-center mt-6 text-gray-600">
        Don't have an account?{" "}
        <button
          type="button"
          className="text-blue-600 hover:underline"
          onClick={() => navigate("/register")}
        >
          Register
        </button>
      </p>
    </form>
  );
}
