import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login/signup
    if (email && password) {
      // For signup, we might want to collect more info, but for this task we'll just log them in
      const userData = {
        email,
        name: email.split("@")[0],
        role: "user",
      };
      login(userData);
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-600 to-white pt-20 pb-40">
      {/* Breadcrumb */}
      <section className="pb-10 pt-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-poppins font-bold text-white mb-4">
            {isSignUp ? "Sign Up" : "Login"}
          </h1>
        </div>
      </section>

      {/* Login/Sign Up Form */}
      <section className="pt-5 pb-0">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto bg-gray-200 rounded-lg shadow-lg p-8">
            {/* Toggle Buttons */}
            <div className="flex justify-center space-x-4 mb-6">
              <button
                onClick={() => setIsSignUp(false)}
                className={`px-6 py-2 font-bold rounded ${
                  !isSignUp
                    ? "bg-orange text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Login
              </button>

              <button
                onClick={() => setIsSignUp(true)}
                className={`px-6 py-2 font-bold rounded ${
                  isSignUp
                    ? "bg-orange text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              {isSignUp && (
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
                />
              )}

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
                required
              />

              {isSignUp && (
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full px-4 py-3 border rounded focus:outline-none focus:border-orange"
                />
              )}

              {!isSignUp && (
                <div className="flex justify-between items-center">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-gray-600">Remember me</span>
                  </label>

                  <a href="#" className="text-orange hover:text-secondary">
                    Forgot Password?
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-orange text-white px-6 py-3 rounded hover:bg-secondary transition-colors font-bold"
              >
                {isSignUp ? "Sign Up" : "Login"}
              </button>
            </form>

            {/* Switch Login / Signup */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                {isSignUp
                  ? "Already have an account?"
                  : "Don't have an account?"}{" "}
                <button
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-orange font-bold hover:text-secondary"
                >
                  {isSignUp ? "Login" : "Sign Up"}
                </button>
              </p>
            </div>

            {/* Social Login */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>

                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                  <i className="fab fa-google text-red-500 mr-2"></i>
                  Google
                </button>

                <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
                  <i className="fab fa-facebook text-blue-600 mr-2"></i>
                  Facebook
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
