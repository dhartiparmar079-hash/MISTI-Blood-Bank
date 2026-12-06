
import { useEffect, useState } from "react";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const API = "https://misti-blood-bank.onrender.com/api/my-requests/";

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          alert("Please Login First!");
          setLoading(false);
          return;
        }

        const response = await fetch(API, {
          method: "GET",
          headers: {
            "Authorization": `Token ${token}`,
            "Content-Type": "application/json"
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Requests load failed");
        }

        setRequests(Array.isArray(data) ? data : []);
        
      } catch (error) {
        console.log("Error:", error);
        alert("Requests load થઈ શકી નથી: " + error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  return (
    <div className="min-h-screen bg-red-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">
        My Blood Requests
      </h1>

      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow-lg overflow-x-auto">
        {loading ? (
          <p className="text-center">Loading...</p>
        ) : (
          <>
            <table className="w-full text-left">
              <thead>
                <tr className="bg-red-100">
                  <th className="p-3">Name</th>
                  <th className="p-3">Mobile</th>
                  <th className="p-3">Blood Group</th>
                  <th className="p-3">City</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr key={request.id} className="border-b">
                    <td className="p-3">{request.name}</td>
                    <td className="p-3">{request.mobile}</td>
                    <td className="p-3">{request.blood_group}</td>
                    <td className="p-3">{request.city}</td>
                    <td className="p-3">{request.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {requests.length === 0 && (
              <p className="text-center p-5">
                No Requests Found
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default MyRequests;

