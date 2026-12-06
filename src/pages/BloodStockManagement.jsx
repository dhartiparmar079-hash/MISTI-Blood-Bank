
import { useEffect, useState } from "react";

function BloodStockManagement() {
  const [stocks, setStocks] = useState([]);
  const [bloodGroup, setBloodGroup] = useState("");
  const [units, setUnits] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "https://misti-blood-bank.onrender.com/api/blood-stock/";

  const fetchStocks = async () => {
    try {
      const response = await fetch(API);
      const data = await response.json();
      setStocks(data);
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  };

  useEffect(() => {
    fetchStocks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editId ? `${API}${editId}/` : API;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          blood_group: bloodGroup,
          units: Number(units),
        }),
      });

      if (response.ok) {
        alert(editId ? "Stock Updated Successfully!" : "Stock Added Successfully!");
        setBloodGroup("");
        setUnits("");
        setEditId(null);
        fetchStocks();
      } else {
        const error = await response.json();
        alert(JSON.stringify(error));
      }
    } catch (error) {
      console.log(error);
      alert("Backend Connection Error");
    }
  };

  const handleEdit = (stock) => {
    setEditId(stock.id);
    setBloodGroup(stock.blood_group);
    setUnits(String(stock.units));
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      const response = await fetch(`${API}${id}/`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Deleted Successfully!");
        fetchStocks();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-red-600 mb-6">
        Blood Stock Management
      </h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md mb-8">
        <h2 className="text-xl font-bold mb-4">
          {editId ? "Edit Blood Stock" : "Add Blood Stock"}
        </h2>

        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          className="border p-3 rounded w-full mb-4"
          required
          disabled={editId !== null}
        >
          <option value="">Select Blood Group</option>
          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
            <option key={group} value={group}>{group}</option>
          ))}
        </select>

        <input
          type="number"
          min="0"
          value={units}
          onChange={(e) => setUnits(e.target.value)}
          placeholder="Enter Units"
          className="border p-3 rounded w-full mb-4"
          required
        />

        <button type="submit" className="bg-red-600 text-white px-6 py-3 rounded-lg">
          {editId ? "Update Stock" : "Add Stock"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setBloodGroup("");
              setUnits("");
            }}
            className="bg-gray-500 text-white px-6 py-3 rounded-lg ml-3"
          >
            Cancel
          </button>
        )}
      </form>

      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-bold mb-4">Blood Stock List</h2>

        <table className="w-full border">
          <thead className="bg-red-600 text-white">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Blood Group</th>
              <th className="p-3">Units</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {stocks.map((stock) => (
              <tr key={stock.id} className="text-center border-b">
                <td className="p-3">{stock.id}</td>
                <td className="p-3">{stock.blood_group}</td>
                <td className="p-3">{stock.units}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleEdit(stock)}
                    className="bg-blue-600 text-white px-4 py-2 rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(stock.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BloodStockManagement;

