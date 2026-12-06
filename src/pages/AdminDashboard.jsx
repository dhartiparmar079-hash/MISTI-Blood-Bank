
import { useEffect, useState } from "react";

function AdminDashboard() {
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [groups, setGroups] = useState([]);
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API = "https://misti-blood-bank.onrender.com/api/";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responses = await Promise.all([
          fetch(`${API}donors/`),
          fetch(`${API}requests/`),
          fetch(`${API}blood-groups/`),
          fetch(`${API}blood-stock/`)
        ]);

        if (responses.some((res) => !res.ok)) {
          throw new Error("API data loading failed");
        }

        const [donorData, requestData, groupData, stockData] =
          await Promise.all(responses.map((res) => res.json()));

        setDonors(donorData);
        setRequests(requestData);
        setGroups(groupData);
        setStocks(stockData);
      } catch (err) {
        console.error("Dashboard Error:", err);
        setError("Dashboard data load કરવામાં સમસ્યા આવી.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const pending = requests.filter(
    (r) => r.status?.toLowerCase() === "pending"
  ).length;

  const accepted = requests.filter(
    (r) => r.status?.toLowerCase() === "approved"
  ).length;

  const rejected = requests.filter(
    (r) => r.status?.toLowerCase() === "rejected"
  ).length;

  const totalUnits = stocks.reduce(
    (total, stock) => total + Number(stock.units || 0),
    0
  );

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const statistics = [
    { title: "Total Donors", count: donors.length, icon: "❤️" },
    { title: "Total Requests", count: requests.length, icon: "📋" },
    { title: "Blood Groups", count: groups.length, icon: "🩸" },
    { title: "Total Blood Units", count: totalUnits, icon: "🧪" },
    { title: "Pending Requests", count: pending, icon: "⏳" },
    { title: "Approved Requests", count: accepted, icon: "✅" },
    { title: "Rejected Requests", count: rejected, icon: "❌" }
  ];

  const managementCards = [
    {
      title: "Donor Management",
      description: "View, add, update and manage blood donors.",
      icon: "🩸",
      link: "/donor-management"
    },
    {
      title: "User Management",
      description: "Manage registered users and their accounts.",
      icon: "👥",
      link: "https://misti-blood-bank.onrender.com/admin/auth/user/"
    },
    {
      title: "Blood Group Management",
      description: "View and manage all blood groups.",
      icon: "❤️",
      link: "/blood-group-management"
    },
    {
      title: "Blood Stock Management",
      description: "Manage available blood units and stock.",
      icon: "🧪",
      link: "/blood-stock-management"
    },
    {
      title: "Blood Request Management",
      description: "View and manage blood requests.",
      icon: "📋",
      link: "/blood-request-management"
    }
  ];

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

        <span className="bg-red-50 text-red-600 px-5 py-3 rounded-lg font-semibold">
          Admin Dashboard
        </span>
      </header>

      <main className="p-5 md:p-8 max-w-7xl mx-auto">

        {/* Welcome */}
        <section className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Welcome, Admin!
          </h2>
          <p className="text-gray-500 mt-2">
            Overview of your MISTI Blood Bank system.
          </p>
        </section>

        {loading && (
          <p className="text-blue-600 mb-5">Loading dashboard data...</p>
        )}

        {error && (
          <p className="bg-red-100 text-red-700 p-4 rounded-lg mb-5">
            {error}
          </p>
        )}

        {/* Statistics */}
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Dashboard Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statistics.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center gap-2">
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

        {/* Management Section */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Management Section
          </h2>

          <p className="text-gray-500 mb-6">
            Select a section to manage your blood bank system.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {managementCards.map((item) => (
              <a
                key={item.title}
                href={item.link}
                target={item.link.startsWith("http") ? "_blank" : "_self"}
                rel="noreferrer"
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition block"
              >
                <div className="flex justify-between items-center">
                  <span className="text-4xl">{item.icon}</span>
                  <span className="text-red-600 text-xl">→</span>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mt-5">
                  {item.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  {item.description}
                </p>

                <p className="text-red-600 font-semibold mt-5">
                  Manage Now →
                </p>
              </a>
            ))}
          </div>
        </section>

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
                  className="bg-red-50 border border-red-100 p-6 rounded-xl text-center"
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
                  className="border border-gray-200 p-6 rounded-xl text-center"
                >
                  <h3 className="text-3xl font-bold text-red-600">
                    {group}
                  </h3>

                  <p className="text-2xl font-bold text-gray-800 mt-3">
                    {units}
                  </p>

                  <p className="text-gray-500 text-sm">Units</p>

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

        <footer className="text-center text-gray-500 mt-10 pb-5">
          © 2026 MISTI Blood Bank Management System
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboard;
