import { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [username, setUsername] = useState("");
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showQuestion, setShowQuestion] = useState(false);
  const [message, setMessage] = useState("");

  const getQuestion = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const response = await fetch(
        "https://misti-blood-bank.onrender.com/api/forgot-password/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ username: username.trim() }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "User not found!");
        return;
      }

      setSecurityQuestion(data.security_question);
      setShowQuestion(true);
    } catch (error) {
      setMessage("Server Connection Failed!");
    }
  };

  const resetPassword = async (e) => {
    e.preventDefault();
    setMessage("");

    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch(
        "https://misti-blood-bank.onrender.com/api/reset-password/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: username.trim(),
            security_answer: securityAnswer.trim(),
            new_password: newPassword,
            confirm_password: confirmPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Password Reset Failed!"
        );
        return;
      }

      setMessage("Password Reset Successfully!");

      setUsername("");
      setSecurityAnswer("");
      setNewPassword("");
      setConfirmPassword("");
      setShowQuestion(false);
    } catch (error) {
      setMessage("Server Connection Failed!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-red-600 mb-6">
          MISTI
        </h1>

        <h2 className="text-xl font-bold text-center mb-6">
          Forgot Password
        </h2>

        {!showQuestion ? (
          <form onSubmit={getQuestion}>
            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border p-3 rounded mb-4"
              required
            />

            <button
              type="submit"
              className="w-full bg-red-600 text-white p-3 rounded hover:bg-red-700"
            >
              Get Security Question
            </button>
          </form>
        ) : (
          <form onSubmit={resetPassword}>

            <p className="font-semibold mb-4 text-gray-700">
              Security Question:
              <br />
              {securityQuestion}
            </p>

            <input
              type="text"
              placeholder="Enter Security Answer"
              value={securityAnswer}
              onChange={(e) => setSecurityAnswer(e.target.value)}
              className="w-full border p-3 rounded mb-4"
              required
            />

            <input
              type="password"
              placeholder="Enter New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border p-3 rounded mb-4"
              required
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border p-3 rounded mb-4"
              required
            />

            <button
              type="submit"
              className="w-full bg-red-600 text-white p-3 rounded hover:bg-red-700"
            >
              Reset Password
            </button>
          </form>
        )}

        {message && (
          <p className="text-center mt-4 text-red-600">
            {message}
          </p>
        )}

        <p className="text-center mt-5">
          <Link to="/login" className="text-red-600 hover:underline">
            Back to Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;

