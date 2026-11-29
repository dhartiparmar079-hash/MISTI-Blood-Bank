
import { useEffect, useState } from "react";

function BloodGroupManagement() {
  const [groups, setGroups] = useState([]);
  const [newGroup, setNewGroup] = useState("");
  const [editId, setEditId] = useState(null);

  const validGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  const fetchGroups = () => {
    fetch("https://misti-blood-bank-backend.onrender.com/api/blood-groups")
      .then((res) => res.json())
      .then((data) => setGroups(data))
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const addGroup = async (e) => {
    e.preventDefault();

    const group = newGroup.trim().toUpperCase();

    if (!validGroups.includes(group)) {
      alert("Please enter a valid blood group!");
      return;
    }

    try {
      const response = await fetch("https://misti-blood-bank-backend.onrender.com/api/blood-groups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ group })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Add failed");

      alert("Blood Group Added Successfully!");
      setNewGroup("");
      fetchGroups();
    } catch (error) {
      alert(error.message);
    }
  };

  const editGroup = (item) => {
    setEditId(item._id);
    setNewGroup(item.group);
  };

  const updateGroup = async (e) => {
    e.preventDefault();

    const group = newGroup.trim().toUpperCase();

    if (!validGroups.includes(group)) {
      alert("Please enter a valid blood group!");
      return;
    }

    try {
      const response = await fetch(
        `https://misti-blood-bank-backend.onrender.com/api/blood-groups/${editId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ group })
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Update failed");

      alert("Blood Group Updated Successfully!");
      setEditId(null);
      setNewGroup("");
      fetchGroups();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteGroup = async (id) => {
    if (!window.confirm("Delete this blood group?")) return;

    try {
      const response = await fetch(
        `https://misti-blood-bank-backend.onrender.com/api/blood-groups/${id}`,
        { method: "DELETE" }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "Delete failed");

      alert("Blood Group Deleted Successfully!");
      fetchGroups();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-red-50 p-8">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">
        Blood Group Management
      </h1>

      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
        <form
          onSubmit={editId ? updateGroup : addGroup}
          className="flex gap-3 mb-6"
        >
          <input
            value={newGroup}
            onChange={(e) => setNewGroup(e.target.value)}
            placeholder="Enter Blood Group"
            className="flex-1 border p-3 rounded-lg"
            required
          />

          <button className="bg-red-600 text-white px-6 rounded-lg">
            {editId ? "Update" : "Add"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setNewGroup("");
              }}
              className="bg-gray-500 text-white px-4 rounded-lg"
            >
              Cancel
            </button>
          )}
        </form>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {groups.map((item) => (
            <div
              key={item._id}
              className="border p-4 rounded-lg text-center"
            >
              <h2 className="text-2xl font-bold text-red-600">
                {item.group}
              </h2>

              <button
                onClick={() => editGroup(item)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg mt-3 mr-2"
              >
                Edit
              </button>

              <button
                onClick={() => deleteGroup(item._id)}
                className="bg-red-600 text-white px-4 py-2 rounded-lg mt-3"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

        {groups.length === 0 && (
          <p className="text-center p-5">No Blood Groups Found</p>
        )}
      </div>
    </div>
  );
}

export default BloodGroupManagement;
