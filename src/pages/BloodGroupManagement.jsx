
import { useEffect, useState } from "react";

function BloodGroupManagement() {
  const [groups, setGroups] = useState([]);
  const [group, setGroup] = useState("");
  const [editId, setEditId] = useState(null);

  const API = "https://misti-blood-bank.onrender.com/api/blood-groups/";

  const fetchGroups = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setGroups(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const saveGroup = async () => {
    if (!group) {
      alert("Please select Blood Group");
      return;
    }

    const url = editId ? API + editId + "/" : API;
    const method = editId ? "PUT" : "POST";

    const response = await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ group }),
    });

    if (response.ok) {
      alert(editId ? "Blood Group Updated!" : "Blood Group Added!");
      setGroup("");
      setEditId(null);
      fetchGroups();
    } else {
      alert("Blood Group already exists or invalid!");
    }
  };

  const editGroup = (item) => {
    setGroup(item.group);
    setEditId(item.id);
  };

  const deleteGroup = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    const response = await fetch(API + id + "/", {
      method: "DELETE",
    });

    if (response.ok) {
      alert("Blood Group Deleted!");
      fetchGroups();
    }
  };

  const cancelEdit = () => {
    setGroup("");
    setEditId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-red-600 mb-6">
        Blood Group Management
      </h1>

      <div className="bg-white p-5 rounded-lg shadow mb-6">
        <h2 className="text-xl font-bold mb-4">
          {editId ? "Edit Blood Group" : "Add Blood Group"}
        </h2>

        <div className="flex flex-wrap gap-3">
          <select
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            className="border p-3 rounded"
          >
            <option value="">Select Blood Group</option>
            {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>

          <button
            onClick={saveGroup}
            className="bg-red-600 text-white px-5 py-2 rounded"
          >
            {editId ? "Update Blood Group" : "Add Blood Group"}
          </button>

          {editId && (
            <button
              onClick={cancelEdit}
              className="bg-gray-500 text-white px-5 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className="bg-white p-5 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Blood Group List</h2>

        <table className="w-full border">
          <thead className="bg-red-100">
            <tr>
              <th className="border p-3">ID</th>
              <th className="border p-3">Blood Group</th>
              <th className="border p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {groups.map((item) => (
              <tr key={item.id}>
                <td className="border p-3 text-center">{item.id}</td>
                <td className="border p-3 text-center">{item.group}</td>
                <td className="border p-3 text-center">
                  <button
                    onClick={() => editGroup(item)}
                    className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteGroup(item.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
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

export default BloodGroupManagement;

