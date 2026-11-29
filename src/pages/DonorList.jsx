import { useEffect, useState } from "react";

function DonorList() {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    fetch("https://misti-blood-bank-backend.onrender.com/api/donors")
      .then((response) => response.json())
      .then((data) => setDonors(data))
      .catch((error) => console.log("Error:", error));
  }, []);

  return (
    <div className="min-h-screen bg-red-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">
        MISTI - Donor List
      </h1>

      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-red-100">
              <th className="p-3">Name</th>
              <th className="p-3">Mobile</th>
              <th className="p-3">Email</th>
              <th className="p-3">Blood Group</th>
              <th className="p-3">City</th>
            </tr>
          </thead>

          <tbody>
            {donors.map((donor) => (
              <tr key={donor._id} className="border-b">
                <td className="p-3">{donor.name}</td>
                <td className="p-3">{donor.mobile}</td>
                <td className="p-3">{donor.email}</td>
                <td className="p-3">{donor.bloodGroup}</td>
                <td className="p-3">{donor.city}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {donors.length === 0 && (
          <p className="text-center p-5">No Donors Found</p>
        )}
      </div>
    </div>
  );
}

export default DonorList;