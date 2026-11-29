
import { Link, useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    alert("Logout Successful!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-red-50 p-6">

      <div className="max-w-6xl mx-auto">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-red-600">
              MISTI User Dashboard
            </h1>

            <p className="text-gray-600 mt-2">
              Welcome, {user?.name || "User"}!
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-3">
              My Profile
            </h2>
            <p className="text-gray-600 mb-4">
              View your account details.
            </p>
            <Link
              to="/my-profile"
              className="text-red-600 font-bold"
            >
              View Profile →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-3">
              Blood Request
            </h2>
            <p className="text-gray-600 mb-4">
              Request blood when needed.
            </p>
            <Link
              to="/blood-request"
              className="text-red-600 font-bold"
            >
              Request Blood →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-3">
              My Requests
            </h2>
            <p className="text-gray-600 mb-4">
              Check your blood request details.
            </p>
            <Link
              to="/my-requests"
              className="text-red-600 font-bold"
            >
              View Requests →
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default UserDashboard;
