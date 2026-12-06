
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import BloodRequest from "./pages/BloodRequest";
import DonorRegistration from "./pages/DonorRegistration";
import DonorList from "./pages/DonorList";
import BloodAvailability from "./pages/BloodAvailability";
import MyRequests from "./pages/MyRequests";
import BloodGroupManagement from "./pages/BloodGroupManagement";
import DonorManagement from "./pages/DonorManagement";
import AdminDashboard from "./pages/AdminDashboard";
import UserRegistration from "./pages/UserRegistration";
import UserLogin from "./pages/UserLogin";
import ForgotPassword from "./pages/ForgotPassword";
import UserDashboard from "./pages/UserDashboard";
import MyProfile from "./pages/MyProfile";
import BloodRequestList from "./pages/BloodRequestList";
import BloodStockManagement from "./pages/BloodStockManagement";
import BloodRequestManagement from "./pages/BloodRequestManagement";

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-5 flex flex-wrap justify-between items-center gap-4">
        <h1 className="text-3xl font-bold text-red-600">
          ❤️ MISTI
        </h1>

        <div className="flex flex-wrap gap-5 font-medium text-gray-700">
          <Link to="/" className="hover:text-red-600">Home</Link>
          <Link to="/availability" className="hover:text-red-600">
            Blood Availability
          </Link>
          <Link to="/request" className="hover:text-red-600">
            Blood Request
          </Link>
          <Link to="/login" className="hover:text-red-600">
            Login
          </Link>
          <Link
            to="/user-register"
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Register
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-red-50 px-6 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-red-600 font-bold text-lg mb-3">
              WELCOME TO MISTI BLOOD BANK
            </p>

            <h2 className="text-5xl font-bold text-gray-900 leading-tight">
              Donate Blood,
              <span className="text-red-600"> Save Lives.</span>
            </h2>

            <p className="text-gray-600 mt-6 text-lg">
              Your one donation can make a big difference.
              Join MISTI Blood Bank and help people in need.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/register"
                className="bg-red-600 text-white px-7 py-3 rounded-lg font-semibold hover:bg-red-700"
              >
                Become a Donor
              </Link>

              <Link
                to="/availability"
                className="border-2 border-red-600 text-red-600 px-7 py-3 rounded-lg font-semibold hover:bg-red-100"
              >
                Check Blood Stock
              </Link>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=900"
              alt="Blood donation"
              className="w-full h-80 object-cover rounded-2xl shadow-xl"
            />
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            About MISTI
          </h2>

          <p className="text-gray-600 mt-5 leading-7">
            MISTI Blood Bank Management System helps manage
            blood donors, blood groups, blood availability
            and blood requests in one place.
            Our goal is to make blood donation management
            simple and organized.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-3xl font-bold text-center mb-10">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-7">

            <div className="p-7 rounded-xl shadow-md text-center hover:shadow-xl">
              <div className="text-5xl">🩸</div>
              <h3 className="text-xl font-bold mt-4">
                Blood Availability
              </h3>
              <p className="text-gray-600 mt-3">
                Check available blood groups and stock.
              </p>
              <Link
                to="/availability"
                className="text-red-600 font-semibold inline-block mt-4"
              >
                View Stock →
              </Link>
            </div>

            <div className="p-7 rounded-xl shadow-md text-center hover:shadow-xl">
              <div className="text-5xl">❤️</div>
              <h3 className="text-xl font-bold mt-4">
                Donor Registration
              </h3>
              <p className="text-gray-600 mt-3">
                Register as a blood donor.
              </p>
              <Link
                to="/register"
                className="text-red-600 font-semibold inline-block mt-4"
              >
                Register Now →
              </Link>
            </div>

            <div className="p-7 rounded-xl shadow-md text-center hover:shadow-xl">
              <div className="text-5xl">📋</div>
              <h3 className="text-xl font-bold mt-4">
                Blood Request
              </h3>
              <p className="text-gray-600 mt-3">
                Submit a blood request easily.
              </p>
              <Link
                to="/request"
                className="text-red-600 font-semibold inline-block mt-4"
              >
                Request Blood →
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-8">
        <h2 className="text-2xl font-bold text-red-400">
          ❤️ MISTI Blood Bank
        </h2>

        <p className="mt-3 text-gray-300">
          Donate Blood | Save Lives
        </p>

        <p className="mt-4 text-gray-400 text-sm">
          © 2026 MISTI Blood Bank Management System
        </p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Donor */}
        <Route path="/register" element={<DonorRegistration />} />
        <Route path="/donors" element={<DonorList />} />
        <Route path="/donor-management" element={<DonorManagement />} />

        {/* Blood Availability */}
        <Route path="/availability" element={<BloodAvailability />} />
        <Route path="/blood-availability" element={<BloodAvailability />} />

        {/* Blood Groups */}
        <Route path="/blood-groups" element={<BloodGroupManagement />} />
        <Route
          path="/blood-group-management"
          element={<BloodGroupManagement />}
        />

        {/* Blood Stock */}
        <Route path="/blood-stock" element={<BloodStockManagement />} />
        <Route
          path="/blood-stock-management"
          element={<BloodStockManagement />}
        />

        {/* Blood Requests */}
        <Route path="/request" element={<BloodRequest />} />
        <Route path="/blood-request" element={<BloodRequest />} />
        <Route path="/my-requests" element={<MyRequests />} />
        <Route path="/blood-request-list" element={<BloodRequestList />} />
        <Route
          path="/blood-request-management"
          element={<BloodRequestManagement />}
        />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        {/* User */}
        <Route path="/user-register" element={<UserRegistration />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/my-profile" element={<MyProfile />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
