
import { useEffect, useState } from "react";

function DonorList() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://misti-blood-bank.onrender.com/api/donors/")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load donors");
        }
        return response.json();
      })
      .then((data) => {
        setDonors(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-red-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">
        MISTI - Donor List
      </h1>

      <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow overflow-x-auto">

        {loading && <p className="text-center">Loading Donors...</p>}

        {error && (
          <p className="text-center text-red-600">{error}</p>
        )}

        {!loading && !error && (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-red-100">
                <th className="p-3">Name</th>
                <th className="p-3">Mobile</th>
                <th className="p-3">Email</th>
                <th className="p-3">Age</th>
                <th className="p-3">Blood Group</th>
                <th className="p-3">City</th>
              </tr>
            </thead>

            <tbody>
              {donors.map((donor) => (
                <tr key={donor.id} className="border-b">
                  <td className="p-3">{donor.name}</td>
                  <td className="p-3">{donor.phone}</td>
                  <td className="p-3">{donor.email}</td>
                  <td className="p-3">{donor.age}</td>
                  <td className="p-3">{donor.blood_group}</td>
                  <td className="p-3">{donor.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!loading && !error && donors.length === 0 && (
          <p className="text-center p-5">No Donors Found</p>
        )}

      </div>
    </div>
  );
}

export default DonorList;

