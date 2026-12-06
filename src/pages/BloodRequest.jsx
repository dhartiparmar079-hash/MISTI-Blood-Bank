
import { useState } from "react";

function BloodRequest() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    blood_group: "",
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

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please Login First!");
      return;
    }

    setMessage("Submitting...");

    try {
      const response = await fetch(
        "https://misti-blood-bank.onrender.com/api/my-requests/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Token ${token}`
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(JSON.stringify(data));
      }

      setMessage("Blood Request Submitted Successfully!");

      setForm({
        name: "",
        mobile: "",
        blood_group: "",
        city: ""
      });

    } catch (error) {
      setMessage("Error: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-red-50 p-8">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-red-600 text-center">
          Blood Request
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Patient Name"
            className="w-full border p-3 rounded-lg"
          />

          <input
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            required
            type="tel"
            placeholder="Mobile Number"
            className="w-full border p-3 rounded-lg"
          />

          <select
            name="blood_group"
            value={form.blood_group}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg"
          >
            <option value="">Select Blood Group</option>

            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
              (group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              )
            )}
          </select>

          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            required
            placeholder="City"
            className="w-full border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-red-600 text-white p-3 rounded-lg font-bold"
          >
            Submit Request
          </button>

          {message && (
            <p className="text-center font-medium">
              {message}
            </p>
          )}

        </form>
      </div>
    </div>
  );
}

export default BloodRequest;

