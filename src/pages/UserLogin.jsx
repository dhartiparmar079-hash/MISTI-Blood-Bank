
import { useState } from "react";

function UserLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const response = await fetch(
        "https://misti-blood-bank.onrender.com/api/users/login/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            username: username.trim(),
            password: password,
          }),
        }
      );

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch (error) {
        console.error("Backend Response:", responseText);
        alert(`Server Error: ${response.status}`);
        return;
      }

      if (!response.ok) {
        console.error("Login Failed:", data);
        alert(data.message || data.error || "Login Failed!");
        return;
      }

      if (!data.token || !data.user) {
        alert("Invalid login response from server!");
        return;
      }

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login Successful!");

      // Admin and Normal User Dashboard
      if (
        data.user.is_superuser === true ||
        data.user.is_staff === true ||
        data.user.role === "admin"
      ) {
        window.location.href = "/admin-dashboard";
      } else {
        window.location.href = "/user-dashboard";
      }

    } catch (error) {
      console.error("Login Error:", error);
      alert("Server Connection Failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm"
      >
        <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
          MISTI Login
        </h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded mb-4 outline-none focus:border-red-500"
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 p-3 rounded mb-3 outline-none focus:border-red-500"
          required
        />

        <div className="text-right mb-5">
          <a
            href="/forgot-password"
            className="text-red-600 hover:underline text-sm"
          >
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-600 text-white p-3 rounded font-semibold hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? "Please Wait..." : "Login"}
        </button>

        <p className="text-center text-gray-500 text-sm mt-5">
          MISTI Blood Bank
        </p>
      </form>
    </div>
  );
}

export default UserLogin;
