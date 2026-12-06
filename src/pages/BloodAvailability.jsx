
import { useEffect, useState } from "react";

function BloodAvailability() {
  const [stocks, setStocks] = useState([]);
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const STOCK_API = "https://misti-blood-bank.onrender.com/api/blood-stock/";
  const DONOR_API = "https://misti-blood-bank.onrender.com/api/donors/";

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const fetchData = async () => {
    setLoading(true);

    try {
      const [stockResponse, donorResponse] = await Promise.all([
        fetch(STOCK_API),
        fetch(DONOR_API),
      ]);

      if (!stockResponse.ok || !donorResponse.ok) {
        throw new Error("Unable to fetch data");
      }

      const stockData = await stockResponse.json();
      const donorData = await donorResponse.json();

      setStocks(stockData);
      setDonors(donorData);
    } catch (error) {
      console.log("Fetch Error:", error);
      alert("Unable to load Blood Availability");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredGroups = bloodGroups.filter((group) =>
    group.toLowerCase().includes(search.toLowerCase())
  );

  const totalUnits = stocks.reduce(
    (total, stock) => total + Number(stock.units),
    0
  );

  return (
    <div className="min-h-screen bg-red-50 p-6">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">
        Blood Availability
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2 className="text-xl text-gray-600">Total Blood Units</h2>
          <p className="text-4xl font-bold text-red-600 mt-3">
            {loading ? "..." : totalUnits}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h2 className="text-xl text-gray-600">Total Registered Donors</h2>
          <p className="text-4xl font-bold text-red-600 mt-3">
            {loading ? "..." : donors.length}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search Blood Group..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border p-3 rounded-lg bg-white"
        />

        <button
          onClick={fetchData}
          className="bg-red-600 text-white px-6 py-3 rounded-lg"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="text-center text-lg">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {filteredGroups.map((group) => {
            const stock = stocks.find(
              (item) => item.blood_group === group
            );

            const groupDonors = donors.filter(
              (donor) => donor.blood_group === group
            );

            const units = stock ? stock.units : 0;

            return (
              <div
                key={group}
                className="bg-white p-6 rounded-xl shadow text-center"
              >
                <h2 className="text-4xl font-bold text-red-600">
                  {group}
                </h2>

                <p className="text-gray-600 mt-3">Available Units</p>
                <p className="text-3xl font-bold mt-2">{units}</p>

                <p className="text-gray-600 mt-3">Registered Donors</p>
                <p className="text-2xl font-bold">{groupDonors.length}</p>

                <p className={`text-sm mt-3 font-semibold ${
                  units > 0 ? "text-green-600" : "text-red-500"
                }`}>
                  {units > 0 ? "Stock Available" : "Out of Stock"}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {!loading && filteredGroups.length === 0 && (
        <p className="text-center mt-6">No Blood Group Found</p>
      )}
    </div>
  );
}

export default BloodAvailability;

