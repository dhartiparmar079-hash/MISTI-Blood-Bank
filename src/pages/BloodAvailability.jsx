import { useEffect, useState } from "react";

function BloodAvailability() {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    fetch("https://misti-blood-bank-backend.onrender.com/api/donors")
      .then((response) => response.json())
      .then((data) => setDonors(data))
      .catch((error) => console.log("Error:", error));
  }, []);

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <div className="min-h-screen bg-red-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">
        Blood Availability
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {bloodGroups.map((group) => {
          const count = donors.filter(
            (donor) => donor.bloodGroup === group
          ).length;

          return (
            <div
              key={group}
              className="bg-white p-6 rounded-xl shadow text-center"
            >
              <h2 className="text-3xl font-bold text-red-600">
                {group}
              </h2>

              <p className="text-gray-600 mt-3">
                Available Donors
              </p>

              <p className="text-2xl font-bold mt-2">
                {count}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default BloodAvailability;