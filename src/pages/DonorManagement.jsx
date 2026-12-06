
import { useEffect, useState } from "react";

const API = "https://misti-blood-bank.onrender.com/api/donors/";

function DonorManagement() {
  const [donors, setDonors] = useState([]);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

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

  const fetchDonors = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();

      if (!response.ok) {
        throw new Error("Donor loading failed");
      }

      setDonors(Array.isArray(data) ? data : []);
    } catch (error) {
      setMessage(error.message);
      setDonors([]);
    }
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const editDonor = (donor) => {
    setEditId(donor.id);
    setForm({
      name: donor.name || "",
      email: donor.email || "",
      phone: donor.phone || "",
      age: donor.age || "",
      gender: donor.gender || "",
      blood_group: donor.blood_group || "",
      city: donor.city || "",
      address: donor.address || ""
    });
  };

  const updateDonor = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API}${editId}/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(JSON.stringify(data));
      }

      alert("Donor Updated Successfully!");
      setEditId(null);
      setMessage("");
      fetchDonors();

    } catch (error) {
      alert(error.message);
    }
  };

  const deleteDonor = async (id) => {
    if (!window.confirm("Delete this donor?")) return;

    try {
      const response = await fetch(`${API}${id}/`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      alert("Donor Deleted Successfully!");
      fetchDonors();

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-red-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">
        Donor Management
      </h1>

      {message && (
        <p className="text-center text-red-600 mb-4">{message}</p>
      )}

      {editId !== null && (
        <form
          onSubmit={updateDonor}
          className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow mb-8 space-y-4"
        >
          <h2 className="text-xl font-bold text-red-600">
            Edit Donor
          </h2>

          {Object.keys(form).map((field) => (
            <input
              key={field}
              name={field}
              value={form[field]}
              onChange={handleChange}
              required
              placeholder={field.replace("_", " ").toUpperCase()}
              className="w-full border p-3 rounded-lg"
            />
          ))}

          <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
            Update Donor
          </button>

          <button
            type="button"
            onClick={() => setEditId(null)}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg ml-2"
          >
            Cancel
          </button>
        </form>
      )}

      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-red-100">
              <th className="p-3">Name</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Blood Group</th>
              <th className="p-3">City</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {donors.map((donor) => (
              <tr key={donor.id} className="border-b">
                <td className="p-3">{donor.name}</td>
                <td className="p-3">{donor.phone}</td>
                <td className="p-3">{donor.blood_group}</td>
                <td className="p-3">{donor.city}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => editDonor(donor)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteDonor(donor.id)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {donors.length === 0 && (
          <p className="text-center p-5">No Donors Found</p>
        )}
      </div>
    </div>
  );
}

export default DonorManagement;

