
import { useEffect, useState } from "react";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    bloodGroup: "",
    city: "",
    status: "Pending"
  });

  // Fetch Logged-in User Requests
  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please Login First!");
        window.location.href = "/user-login";
        return;
      }

      const response = await fetch(
        "https://misti-blood-bank-backend.onrender.com/api/my-requests",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load requests");
      }

      setRequests(data);

    } catch (error) {
      console.log("Error:", error);
      alert(error.message);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const editRequest = (request) => {
    setEditId(request._id);

    setForm({
      name: request.name,
      mobile: request.mobile,
      bloodGroup: request.bloodGroup,
      city: request.city,
      status: request.status
    });
  };

  // Update Request
  const updateRequest = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `https://misti-blood-bank-backend.onrender.com/api/requests/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Update failed");
      }

      alert("Request Updated Successfully!");
      setEditId(null);
      fetchRequests();

    } catch (error) {
      alert(error.message);
    }
  };

  // Delete Request
  const deleteRequest = async (id) => {
    if (!window.confirm("Delete this request?")) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `https://misti-blood-bank-backend.onrender.com/api/requests/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      alert("Request Deleted Successfully!");
      fetchRequests();

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-red-50 p-8">

      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">
        My Blood Requests
      </h1>

      {editId && (
        <form
          onSubmit={updateRequest}
          className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow mb-8"
        >
          <h2 className="text-xl font-bold mb-4">
            Edit Blood Request
          </h2>

          <input
            className="border p-3 w-full mb-3 rounded"
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          <input
            className="border p-3 w-full mb-3 rounded"
            placeholder="Mobile"
            value={form.mobile}
            onChange={(e) =>
              setForm({ ...form, mobile: e.target.value })
            }
            required
          />

          <select
            className="border p-3 w-full mb-3 rounded"
            value={form.bloodGroup}
            onChange={(e) =>
              setForm({ ...form, bloodGroup: e.target.value })
            }
            required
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
            className="border p-3 w-full mb-3 rounded"
            placeholder="City"
            value={form.city}
            onChange={(e) =>
              setForm({ ...form, city: e.target.value })
            }
            required
          />

          <select
            className="border p-3 w-full mb-4 rounded"
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
          >
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <button
            type="submit"
            className="bg-green-600 text-white px-5 py-2 rounded mr-2"
          >
            Update Request
          </button>

          <button
            type="button"
            onClick={() => setEditId(null)}
            className="bg-gray-500 text-white px-5 py-2 rounded"
          >
            Cancel
          </button>
        </form>
      )}

      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-lg overflow-x-auto">

        <table className="w-full text-left">

          <thead>
            <tr className="bg-red-100">
              <th className="p-3">Name</th>
              <th className="p-3">Mobile</th>
              <th className="p-3">Blood Group</th>
              <th className="p-3">City</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((request) => (
              <tr key={request._id} className="border-b">

                <td className="p-3">{request.name}</td>
                <td className="p-3">{request.mobile}</td>
                <td className="p-3">{request.bloodGroup}</td>
                <td className="p-3">{request.city}</td>
                <td className="p-3">{request.status}</td>

                <td className="p-3">

                  <button
                    onClick={() => editRequest(request)}
                    className="bg-blue-600 text-white px-3 py-2 rounded mb-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteRequest(request._id)}
                    className="bg-red-600 text-white px-3 py-2 rounded"
                  >
                    Delete
                  </button>

                </td>
              </tr>
            ))}
          </tbody>

        </table>

        {requests.length === 0 && (
          <p className="text-center p-5">
            No Requests Found
          </p>
        )}

      </div>
    </div>
  );
}

export default MyRequests;
