import { useEffect, useState } from "react";

function DonorManagement() {
  const [donors, setDonors] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    bloodGroup: "",
    city: ""
  });

  const fetchDonors = () => {
    fetch("https://misti-blood-bank-backend.onrender.com/api/donors")
      .then((res) => res.json())
      .then((data) => setDonors(data))
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    fetchDonors();
  }, []);

  // Edit Donor
  const editDonor = (donor) => {
    setEditId(donor._id);
    setForm({
      name: donor.name,
      mobile: donor.mobile,
      email: donor.email || "",
      bloodGroup: donor.bloodGroup,
      city: donor.city
    });
  };

  // Update Donor
  const updateDonor = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `https://misti-blood-bank-backend.onrender.com/api/donors/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Update failed");
      }

      alert("Donor Updated Successfully!");

      setEditId(null);
      setForm({
        name: "",
        mobile: "",
        email: "",
        bloodGroup: "",
        city: ""
      });

      fetchDonors();
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete Donor
  const deleteDonor = async (id) => {
    const confirmDelete = window.confirm("Delete this donor?");

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `https://misti-blood-bank-backend.onrender.com/api/donors/${id}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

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

      {editId && (
        <form
          onSubmit={updateDonor}
          className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow mb-8 space-y-4"
        >
          <h2 className="text-xl font-bold text-red-600">
            Edit Donor
          </h2>

          <input
            name="name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
            placeholder="Name"
            className="w-full border p-3 rounded-lg"
          />

          <input
            name="mobile"
            value={form.mobile}
            onChange={(e) =>
              setForm({ ...form, mobile: e.target.value })
            }
            required
            placeholder="Mobile"
            className="w-full border p-3 rounded-lg"
          />

          <input
            name="email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            type="email"
            placeholder="Email"
            className="w-full border p-3 rounded-lg"
          />

          <select
            name="bloodGroup"
            value={form.bloodGroup}
            onChange={(e) =>
              setForm({ ...form, bloodGroup: e.target.value })
            }
            required
            className="w-full border p-3 rounded-lg"
          >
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
            onChange={(e) =>
              setForm({ ...form, city: e.target.value })
            }
            required
            placeholder="City"
            className="w-full border p-3 rounded-lg"
          />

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
              <th className="p-3">Mobile</th>
              <th className="p-3">Blood Group</th>
              <th className="p-3">City</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {donors.map((donor) => (
              <tr key={donor._id} className="border-b">
                <td className="p-3">{donor.name}</td>
                <td className="p-3">{donor.mobile}</td>
                <td className="p-3">{donor.bloodGroup}</td>
                <td className="p-3">{donor.city}</td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => editDonor(donor)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteDonor(donor._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Delete
                  </button>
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