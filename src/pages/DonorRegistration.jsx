
import { useState } from "react";

function DonorRegistration() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    bloodGroup: "",
    city: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Saving...");

    try {
      const response = await fetch("https://misti-blood-bank-backend.onrender.com/api/donors", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(form)
});

console.log("API Status:", response.status);
console.log("API URL:", response.url);
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }

      setMessage("Donor Registered Successfully!");
      setForm({
        name: "",
        mobile: "",
        email: "",
        bloodGroup: "",
        city: ""
      });
    } catch (error) {
      setMessage("Error: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-red-50 p-8">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-red-600 text-center">
          Donor Registration
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Join MISTI Blood Bank
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block font-medium">Full Name</label>
            <input name="name" value={form.name} onChange={handleChange}
              required placeholder="Enter your name"
              className="w-full border p-3 rounded-lg mt-2" />
          </div>

          <div>
            <label className="block font-medium">Mobile Number</label>
            <input name="mobile" value={form.mobile} onChange={handleChange}
              required type="tel" placeholder="Enter mobile number"
              className="w-full border p-3 rounded-lg mt-2" />
          </div>

          <div>
            <label className="block font-medium">Email</label>
            <input name="email" value={form.email} onChange={handleChange}
              type="email" placeholder="Enter email"
              className="w-full border p-3 rounded-lg mt-2" />
          </div>

          <div>
            <label className="block font-medium">Blood Group</label>
            <select name="bloodGroup" value={form.bloodGroup}
              onChange={handleChange} required
              className="w-full border p-3 rounded-lg mt-2">
              <option value="">Select Blood Group</option>
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(group =>
                <option key={group} value={group}>{group}</option>
              )}
            </select>
          </div>

          <div>
            <label className="block font-medium">City</label>
            <input name="city" value={form.city} onChange={handleChange}
              required placeholder="Enter your city"
              className="w-full border p-3 rounded-lg mt-2" />
          </div>

          <button type="submit"
            className="w-full bg-red-600 text-white p-3 rounded-lg font-bold">
            Register Now
          </button>

          {message && <p className="text-center mt-3">{message}</p>}
        </form>
      </div>
    </div>
  );
}

export default DonorRegistration;
