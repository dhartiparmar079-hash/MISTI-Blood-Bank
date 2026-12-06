
import { useEffect, useState } from "react";

function AdminDashboard() {
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [groups, setGroups] = useState([]);
  const [stocks, setStocks] = useState([]);

  const API = "https://misti-blood-bank.onrender.com/api/";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [donorRes, requestRes, groupRes, stockRes] =
          await Promise.all([
            fetch(`${API}donors/`),
            fetch(`${API}requests/`),
            fetch(`${API}blood-groups/`),
            fetch(`${API}blood-stock/`)
          ]);

        if (!donorRes.ok || !requestRes.ok ||
            !groupRes.ok || !stockRes.ok) {
          throw new Error("API loading failed");
        }

        const [donorData, requestData, groupData, stockData] =
          await Promise.all([
            donorRes.json(),
            requestRes.json(),
            groupRes.json(),
            stockRes.json()
          ]);

        setDonors(donorData);
        setRequests(requestData);
        setGroups(groupData);
        setStocks(stockData);
      } catch (error) {
        console.log("Dashboard Error:", error);
      }
    };

    fetchData();
  }, []);

  const pending = requests.filter(
    (r) => r.status === "Pending"
  ).length;

  const accepted = requests.filter(
    (r) => r.status === "Approved"
  ).length;

  const rejected = requests.filter(
    (r) => r.status === "Rejected"
  ).length;

  const totalUnits = stocks.reduce(
    (total, stock) => total + Number(stock.units || 0),
    0
  );

  const statistics = [
    { title: "Total Donors", count: donors.length, icon: "❤️" },
    { title: "Total Requests", count: requests.length, icon: "📋" },
    { title: "Blood Groups", count: groups.length, icon: "🩸" },
    { title: "Total Blood Units", count: totalUnits, icon: "🧪" },
    { title: "Pending Requests", count: pending, icon: "⏳" },
    { title: "Approved Requests", count: accepted, icon: "✅" },
    { title: "Rejected Requests", count: rejected, icon: "❌" }
  ];

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-white shadow-md px-6 py-5 flex flex-wrap justify-between items-center gap-3">
        <div>
          <h1 className="text-3xl font-bold text-red-600">
            ❤️ MISTI
          </h1>
          <p className="text-gray-500 text-sm">
            Blood Bank Management System
          </p>
        </div>

        <div className="bg-red-50 text-red-600 px-5 py-3 rounded-lg font-semibold">
          Admin Dashboard
        </div>
      </header>

      <main className="p-5 md:p-8 max-w-7xl mx-auto">

        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Welcome, Admin!
          </h2>
          <p className="text-gray-500 mt-2">
            Overview of your MISTI Blood Bank system.
          </p>
        </div>

        {/* Statistics */}
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Dashboard Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statistics.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="flex justify-between items-center">
                <p className="text-gray-500 font-medium">
                  {item.title}
                </p>
                <span className="text-3xl bg-red-50 p-3 rounded-xl">
                  {item.icon}
                </span>
              </div>

              <p className="text-4xl font-bold text-red-600 mt-5">
                {item.count}
              </p>
            </div>
          ))}
        </div>

        {/* Donor Statistics */}
        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm mt-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            🩸 Blood Group Donor Statistics
          </h2>

          <p className="text-gray-500 mb-6">
            Total donors according to blood groups.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {bloodGroups.map((group) => {
              const count = donors.filter(
                (donor) => donor.blood_group === group
              ).length;

              return (
                <div
                  key={group}
                  className="bg-red-50 border border-red-100 p-6 rounded-xl text-center hover:bg-red-100 transition"
                >
                  <h3 className="text-3xl font-bold text-red-600">
                    {group}
                  </h3>
                  <p className="text-gray-600 mt-2 font-medium">
                    {count} Donors
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Blood Stock */}
        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            🧪 Blood Stock Statistics
          </h2>

          <p className="text-gray-500 mb-6">
            Current available blood units.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {bloodGroups.map((group) => {
              const stock = stocks.find(
                (item) => item.blood_group === group
              );

              const units = stock ? Number(stock.units) : 0;

              return (
                <div
                  key={group}
                  className="border border-gray-200 p-6 rounded-xl text-center hover:shadow-md transition"
                >
                  <h3 className="text-3xl font-bold text-red-600">
                    {group}
                  </h3>

                  <p className="text-2xl font-bold text-gray-800 mt-3">
                    {units}
                  </p>

                  <p className="text-gray-500 text-sm">
                    Units
                  </p>

                  <span
                    className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-semibold ${
                      units > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {units > 0 ? "Available" : "Out of Stock"}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 mt-10 pb-5">
          © 2026 MISTI Blood Bank Management System
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboard;

