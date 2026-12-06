
import { useEffect, useState } from "react";

function BloodRequestManagement() {
  const [requests, setRequests] = useState([]);

  const API = "https://misti-blood-bank.onrender.com/api/requests/";

  const fetchRequests = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(`${API}${id}/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        alert("Request " + status + " Successfully!");
        fetchRequests();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteRequest = async (id) => {
    if (!window.confirm("Delete this request?")) return;

    const response = await fetch(`${API}${id}/`, {
      method: "DELETE",
    });

    if (response.ok) {
      alert("Request Deleted!");
      fetchRequests();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-red-600 mb-6">
        Blood Request Management
      </h1>

      <button
        onClick={fetchRequests}
        className="bg-blue-600 text-white px-5 py-2 rounded mb-5"
      >
        Refresh
      </button>

      <div className="bg-white p-5 rounded-xl shadow overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Mobile</th>
              <th className="p-3">Blood Group</th>
              <th className="p-3">City</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((item) => (
              <tr key={item.id} className="text-center border-b">
                <td className="p-3">{item.id}</td>
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.mobile}</td>
                <td className="p-3">{item.blood_group}</td>
                <td className="p-3">{item.city}</td>
                <td className="p-3">{item.status}</td>
                <td className="p-3">
                  <button
                    onClick={() => updateStatus(item.id, "Approved")}
                    className="bg-green-600 text-white px-3 py-2 rounded m-1"
                  >
                    Approved
                  </button>

                  <button
                    onClick={() => updateStatus(item.id, "Rejected")}
                    className="bg-orange-500 text-white px-3 py-2 rounded m-1"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() => deleteRequest(item.id)}
                    className="bg-red-600 text-white px-3 py-2 rounded m-1"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {requests.length === 0 && (
          <p className="text-center p-5">No Blood Requests Found</p>
        )}
      </div>
    </div>
  );
}

export default BloodRequestManagement;

