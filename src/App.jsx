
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
import UserDashboard from "./pages/UserDashboard";
import MyProfile from "./pages/MyProfile";

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="flex flex-wrap justify-between items-center gap-4 p-6 shadow">
        <h1 className="text-3xl font-bold text-red-600">MISTI</h1>

        <div className="flex flex-wrap gap-4">
          <Link to="/">Home</Link>
          <Link to="/register">Donors</Link>
          <Link to="/donors">Donor List</Link>
          <Link to="/availability">Blood Availability</Link>
          <Link to="/request">Blood Request</Link>
          <Link to="/my-requests">My Requests</Link>
          <Link to="/blood-groups">Blood Groups</Link>
          <Link to="/donor-management">Donor Management</Link>
          <Link to="/admin">Admin Dashboard</Link>
          <Link to="/user-register">User Register</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <section className="bg-red-50 text-center py-24 px-4">
        <h2 className="text-5xl font-bold">
          Donate Blood, Save Lives
        </h2>

        <p className="mt-5 text-gray-600">
          Your small donation can save someone's life.
        </p>

        <Link
          to="/register"
          className="inline-block mt-8 bg-red-600 text-white px-8 py-3 rounded-lg"
        >
          Become a Donor
        </Link>
      </section>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/register" element={<DonorRegistration />} />
        <Route path="/donors" element={<DonorList />} />
        <Route path="/availability" element={<BloodAvailability />} />
        <Route path="/request" element={<BloodRequest />} />
        <Route path="/blood-request"element={<BloodRequest />}/>
        <Route path="/blood-groups" element={<BloodGroupManagement />} />
        <Route path="/donor-management" element={<DonorManagement />} />
        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/user-register" element={<UserRegistration />} />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/my-profile" element={<MyProfile />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
