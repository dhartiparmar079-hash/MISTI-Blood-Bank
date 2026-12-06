
import { useState } from "react";

function UserLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
       "http://172.16.10.217:8000/api/users/login/"
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Login Failed!");
        return;
      }

      // Clear previous user's login data
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      // Save new user's login data
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login Successful!");

      window.location.href = "/user-dashboard";

    } catch (error) {
      console.log("Login Error:", error);
      alert("Server Connection Failed!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >
        <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
          MISTI Login
        </h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border p-3 rounded mb-4"
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded mb-2"
          required
        />

        <div className="text-right mb-4">
          <a
            href="/forgot-password"
            className="text-red-600 hover:underline text-sm"
          >
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          className="w-full bg-red-600 text-white p-3 rounded hover:bg-red-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default UserLogin;
