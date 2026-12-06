
import { useState } from "react";

function UserRegistration() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://misti-blood-bank.onrender.com/api/users/register/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username: username.trim(),
            email: email.trim(),
            password,
            security_question: securityQuestion,
            security_answer: securityAnswer
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(JSON.stringify(data));
        return;
      }

      alert("Registration Successful! Now Login with your Username.");

      setName("");
      setUsername("");
      setEmail("");
      setPassword("");
      setSecurityQuestion("");
      setSecurityAnswer("");

    } catch (error) {
      console.log(error);
      alert("Server Connection Failed!");
    }
  };

  return (
    <div className="min-h-screen bg-red-50 flex justify-center items-center py-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >
        <h1 className="text-3xl font-bold text-red-600 text-center mb-6">
          User Registration
        </h1>

        <input
          type="text"
          placeholder="Enter Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-3 w-full mb-4 rounded"
          required
        />

        <input
          type="text"
          placeholder="Create Unique Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-3 w-full mb-4 rounded"
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-3 w-full mb-4 rounded"
          required
        />

        <input
          type="password"
          placeholder="Create Password (Minimum 8 Characters)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-3 w-full mb-4 rounded"
          minLength={8}
          required
        />

        <label className="block font-semibold mb-2">
          Security Question
        </label>

        <select
          value={securityQuestion}
          onChange={(e) => setSecurityQuestion(e.target.value)}
          className="border p-3 w-full mb-4 rounded"
          required
        >
          <option value="">Select Security Question</option>
          <option value="What is your favourite color?">What is your favourite color?</option>
          <option value="What is your favourite food?">What is your favourite food?</option>
          <option value="What is your first school name?">What is your first school name?</option>
          <option value="What is your favourite subject?">What is your favourite subject?</option>
        </select>

        <input
          type="text"
          placeholder="Enter Security Answer"
          value={securityAnswer}
          onChange={(e) => setSecurityAnswer(e.target.value)}
          className="border p-3 w-full mb-4 rounded"
          required
        />

        <button
          type="submit"
          className="bg-red-600 text-white p-3 w-full rounded hover:bg-red-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default UserRegistration;

