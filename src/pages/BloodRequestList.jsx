
import { useEffect, useState } from "react";

function BloodRequestList() {
  const API = "https://misti-blood-bank.onrender.com/api/requests/";

  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Blood Requests
  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Failed to load requests");
      }

      const data = await response.json();
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Search Feature
  const filteredRequests = requests.filter((request) => {
    const value = search.toLowerCase();

    return (
      request.name?.toLowerCase().includes(value) ||
      request.mobile?.includes(value) ||
      request.blood_group?.toLowerCase().includes(value) ||
      request.city?.toLowerCase().includes(value)
    );
  });

  // Update Status
  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}${id}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error("Status update failed");
      }

      setRequests((previous) =>
        previous.map((request) =>
          request.id === id
            ? { ...request, status }
            : request
        )
      );

      alert("Status Updated Successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  // Delete Request
  const deleteRequest = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this request?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API}${id}/`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      setRequests((previous) =>
        previous.filter((request) => request.id !== id)
      );

      alert("Request Deleted Successfully!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h1 className="text-3xl font-bold text-red-600">
          MISTI - Blood Request Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage all blood requests easily.
        </p>
      </div>

      {/* Total Requests */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500">Total Requests</h2>
          <p className="text-3xl font-bold text-red-600">
            {requests.length}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500">Pending Requests</h2>
          <p className="text-3xl font-bold text-yellow-600">
            {requests.filter((r) => r.status === "Pending").length}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500">Approved Requests</h2>
          <p className="text-3xl font-bold text-green-600">
            {requests.filter((r) => r.status === "Approved").length}
          </p>
        </div>

      </div>

      {/* Search */}
      <div className="bg-white p-5 rounded-xl shadow mb-6">
        <input
          type="text"
          placeholder="Search Name, Mobile, Blood Group or City..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      {/* Request Table */}
      <div className="bg-white p-5 rounded-xl shadow overflow-x-auto">

        <h2 className="text-xl font-bold mb-5">
          Blood Request List
        </h2>

        {loading && <p>Loading Requests...</p>}

        {error && (
          <p className="text-red-600 mb-4">{error}</p>
        )}

        {!loading && !error && (
          <table className="w-full border-collapse min-w-[850px]">

            <thead>
              <tr className="bg-red-600 text-white">
                <th className="p-3">ID</th>
                <th>Name</th>
                <th>Mobile</th>
                <th>Blood Group</th>
                <th>City</th>
                <th>Status</th>
                <th>Update Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRequests.map((request) => (

                <tr key={request.id} className="text-center border-b">

                  <td className="p-3">{request.id}</td>

                  <td>{request.name}</td>

                  <td>{request.mobile}</td>

                  <td className="font-bold text-red-600">
                    {request.blood_group}
                  </td>

                  <td>{request.city}</td>

                  <td>
                    <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700">
                      {request.status}
                    </span>
                  </td>

                  <td>
                    <select
                      value={request.status}
                      onChange={(e) =>
                        updateStatus(request.id, e.target.value)
                      }
                      className="border p-2 rounded"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>

                  <td>
                    <button
                      onClick={() => deleteRequest(request.id)}
                      className="bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}

              {filteredRequests.length === 0 && (
                <tr>
                  <td colSpan="8" className="p-5 text-center text-gray-500">
                    No Blood Requests Found
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        )}

      </div>

    </div>
  );
}

export default BloodRequestList;

