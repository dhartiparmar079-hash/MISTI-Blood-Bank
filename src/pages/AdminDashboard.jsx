
import { useEffect, useState } from "react";

function AdminDashboard() {
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    fetch("https://misti-blood-bank-backend.onrender.com/api/donors")
      .then((res) => res.json())
      .then((data) => setDonors(data))
      .catch((err) => console.log(err));

    fetch("https://misti-blood-bank-backend.onrender.com/api/requests")
      .then((res) => res.json())
      .then((data) => setRequests(data))
      .catch((err) => console.log(err));

    fetch("https://misti-blood-bank-backend.onrender.com/api/blood-groups")
      .then((res) => res.json())
      .then((data) => setGroups(data))
      .catch((err) => console.log(err));
  }, []);

  const pendingRequests = requests.filter(
    (request) => request.status === "Pending"
  );

  const statistics = [
    { title: "Total Donors", count: donors.length },
    { title: "Total Requests", count: requests.length },
    { title: "Total Blood Groups", count: groups.length },
    { title: "Pending Requests", count: pendingRequests.length }
  ];

  return (
    <div className="min-h-screen bg-red-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">
        MISTI Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statistics.map((item) => (
          <div
            key={item.title}
            className="bg-white p-6 rounded-xl shadow text-center"
          >
            <h2 className="text-lg font-semibold text-gray-600">
              {item.title}
            </h2>

            <p className="text-4xl font-bold text-red-600 mt-3">
              {item.count}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow mt-8">
        <h2 className="text-2xl font-bold text-red-600 mb-5">
          Blood Group Statistics
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => {
            const count = donors.filter(
              (donor) => donor.bloodGroup === group
            ).length;

            return (
              <div
                key={group}
                className="border p-5 rounded-lg text-center"
              >
                <h3 className="text-2xl font-bold text-red-600">
                  {group}
                </h3>
                <p className="text-gray-600 mt-2">
                  {count} Donors
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
