//RegisterForm.tsx

import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import Button from "../../../components/ui/Button";
import { registerUser } from "../services/authService";

export default function RegisterForm() {
  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Loading & error state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  /**
   * Handle registration form submission.
   */
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await registerUser({
        email,
        password,
      });

      // Save the user id returned from backend
      localStorage.setItem("userId", response.user_id);

      console.log(response);

      alert("Registration Successful!");
      navigate("/login");

      // Later we'll navigate to the Login page
      // navigate("/login");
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
      className="max-w-md mx-auto p-8 rounded-xl shadow-lg bg-white"
    >
      <h2 className="text-3xl font-bold mb-8 text-center">Create Account</h2>

      {/* Email */}
      <div className="mb-5">
        <label className="block mb-2 font-medium">Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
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
          placeholder="Enter your password"
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {/* Error Message */}
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {/* Register Button */}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Creating Account..." : "Register"}
      </Button>
    </form>
  );
}
