
import { useState } from "react";

function DonorRegistration() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    blood_group: "",
    city: "",
    address: ""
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
      const response = await fetch(
        "https://misti-blood-bank.onrender.com/api/donors/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...form,
            age: Number(form.age)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(JSON.stringify(data));
      }

      setMessage("Donor Registered Successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        age: "",
        gender: "",
        blood_group: "",
        city: "",
        address: ""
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

          <input name="name" value={form.name}
            onChange={handleChange} required
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg" />

          <input name="email" type="email" value={form.email}
            onChange={handleChange} required
            placeholder="Email"
            className="w-full border p-3 rounded-lg" />

          <input name="phone" value={form.phone}
            onChange={handleChange} required
            placeholder="Mobile Number"
            className="w-full border p-3 rounded-lg" />

          <input name="age" type="number" value={form.age}
            onChange={handleChange} required
            placeholder="Age"
            className="w-full border p-3 rounded-lg" />

          <select name="gender" value={form.gender}
            onChange={handleChange} required
            className="w-full border p-3 rounded-lg">
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <select name="blood_group" value={form.blood_group}
            onChange={handleChange} required
            className="w-full border p-3 rounded-lg">
            <option value="">Select Blood Group</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(group =>
              <option key={group} value={group}>{group}</option>
            )}
          </select>

          <input name="city" value={form.city}
            onChange={handleChange} required
            placeholder="City"
            className="w-full border p-3 rounded-lg" />

          <textarea name="address" value={form.address}
            onChange={handleChange} required
            placeholder="Full Address"
            className="w-full border p-3 rounded-lg" />

          <button type="submit"
            className="w-full bg-red-600 text-white p-3 rounded-lg font-bold">
            Register Now
          </button>

          {message && (
            <p className="text-center mt-3 break-words">{message}</p>
          )}

        </form>
      </div>
    </div>
  );
}

export default DonorRegistration;

