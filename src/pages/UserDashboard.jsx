
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    fetch("https://misti-blood-bank.onrender.com/api/blood-stock/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load stock");
        return res.json();
      })
      .then((data) => setStocks(data))
      .catch((err) => console.log("Stock Error:", err));
  }, []);

  const totalUnits = stocks.reduce(
    (total, item) => total + Number(item.units || 0),
    0
  );

  const availableGroups = stocks.filter(
    (item) => Number(item.units) > 0
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    alert("Logout Successful!");
    navigate("/login");
  };

  const dashboardLinks = [
    {
      icon: "👤",
      title: "My Profile",
      description: "View your account details.",
      link: "/my-profile",
      button: "View Profile"
    },
    {
      icon: "🩸",
      title: "Blood Request",
      description: "Submit a new blood request.",
      link: "/blood-request",
      button: "Request Blood"
    },
    {
      icon: "📋",
      title: "My Requests",
      description: "Check your blood request details.",
      link: "/my-requests",
      button: "View Requests"
    },
    {
      icon: "❤️",
      title: "Blood Availability",
      description: "Check available blood stock.",
      link: "/availability",
      button: "Check Availability"
    }
  ];

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-white shadow-md px-6 py-5 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-red-600">
            ❤️ MISTI
          </h1>
          <p className="text-sm text-gray-500">
            Blood Bank Management System
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
        >
          Logout
        </button>
      </header>

      <main className="max-w-6xl mx-auto p-5 md:p-8">

        {/* Welcome */}
        <section className="bg-white rounded-2xl shadow-sm p-7 mb-8 border-l-4 border-red-600">
          <p className="text-red-600 font-semibold">
            USER DASHBOARD
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mt-2">
            Welcome, {user?.name || user?.username || "User"}!
          </h2>

          <p className="text-gray-500 mt-3">
            Manage your profile, blood requests and check blood availability.
          </p>
        </section>

        {/* Statistics */}
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Blood Stock Overview
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">

          <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition">
            <div className="flex justify-between items-center">
              <h3 className="text-gray-500 font-semibold">
                Total Blood Units
              </h3>
              <span className="text-3xl bg-red-50 p-3 rounded-xl">
                🩸
              </span>
            </div>

            <p className="text-4xl font-bold text-red-600 mt-5">
              {totalUnits}
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl shadow-sm hover:shadow-lg transition">
            <div className="flex justify-between items-center">
              <h3 className="text-gray-500 font-semibold">
                Available Blood Groups
              </h3>
              <span className="text-3xl bg-green-50 p-3 rounded-xl">
                ❤️
              </span>
            </div>

            <p className="text-4xl font-bold text-green-600 mt-5">
              {availableGroups}
            </p>
          </div>

        </div>

        {/* Quick Links */}
        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Quick Access
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {dashboardLinks.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <span className="text-4xl">
                {item.icon}
              </span>

              <h3 className="text-xl font-bold text-gray-800 mt-4">
                {item.title}
              </h3>

              <p className="text-gray-500 mt-3 min-h-12">
                {item.description}
              </p>

              <Link
                to={item.link}
                className="inline-block mt-5 text-red-600 font-bold hover:underline"
              >
                {item.button} →
              </Link>
            </div>
          ))}

        </div>

        {/* Blood Stock */}
        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm mt-10">

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            🩸 Available Blood Stock
          </h2>

          <p className="text-gray-500 mb-6">
            Check the current availability of blood groups.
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
                  className="border border-gray-200 p-5 rounded-xl text-center hover:shadow-md transition"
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

export default UserDashboard;

