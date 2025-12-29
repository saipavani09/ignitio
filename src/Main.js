import { useState } from "react";
import { supabase } from "./supabase";

function Main() {
  const [mode, setMode] = useState("login"); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit() {
    setSuccessMsg("");
    setErrorMsg("");

    if (!email || !password) {
      setErrorMsg("Email and password are required.");
      return;
    }

    let result;
    if (mode === "signup") {
      result = await supabase.auth.signUp({
        email: email.trim(),
        password: password.trim(),
      });
    } else {
      result = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });
    }

    if (result.error) {
      setErrorMsg(result.error.message);
    } else {
      setSuccessMsg(
        mode === "signup"
          ? "Account created successfully. Please log in."
          : "Login successful!"
      );
      setEmail("");
      setPassword("");
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      
      {/* LEFT PANEL */}
      <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-indigo-900 to-slate-900 text-white px-10">
        <h1 className="text-4xl font-extrabold mb-4">Auth System</h1>
        <p className="text-indigo-200 text-center max-w-sm">
          
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex items-center justify-center bg-gray-100 px-4">
        <div className="bg-white w-full max-w-md rounded-xl shadow-xl p-8">

          {/* MODE TOGGLE */}
          <div className="flex mb-6 border rounded-lg overflow-hidden">
            <button
              onClick={() => {
                setMode("login");
                setErrorMsg("");
                setSuccessMsg("");
              }}
              className={`w-1/2 py-2 text-sm font-semibold ${
                mode === "login"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              Login
            </button>

            <button
              onClick={() => {
                setMode("signup");
                setErrorMsg("");
                setSuccessMsg("");
              }}
              className={`w-1/2 py-2 text-sm font-semibold ${
                mode === "signup"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              Register
            </button>
          </div>

          {/* TITLE */}
          <h2 className="text-2xl font-bold text-center mb-2">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h2>

          <p className="text-sm text-gray-500 text-center mb-6">
            {mode === "login"
              ? "Sign in to continue"
              : "Fill the details to get started"}
          </p>

          {/* ERROR MESSAGE */}
          {errorMsg && (
            <div className="mb-4 text-sm text-red-700 bg-red-100 px-3 py-2 rounded">
              {errorMsg}
            </div>
          )}

          {/* SUCCESS MESSAGE */}
          {successMsg && (
            <div className="mb-4 text-sm text-green-700 bg-green-100 px-3 py-2 rounded">
              {successMsg}
            </div>
          )}

          {/* INPUTS */}
          <input
            type="email"
            placeholder="Email address"
            className="w-full mb-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-6 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* SUBMIT BUTTON */}
          <button
            onClick={handleSubmit}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            {mode === "login" ? "Login" : "Create Account"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Main;
