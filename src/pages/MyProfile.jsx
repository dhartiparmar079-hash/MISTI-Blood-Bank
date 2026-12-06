
function MyProfile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-red-50 flex justify-center items-center p-6">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-red-600 text-center mb-6">
          My Profile
        </h1>

        {user ? (
          <>
            <p className="mb-4">
              <b>Name:</b> {user.name}
            </p>

            <p className="mb-4">
              <b>Email:</b> {user.email}
            </p>
          </>
        ) : (
          <p className="text-red-600">
            Please Login First!
          </p>
        )}

      </div>
    </div>
  );
}

export default MyProfile;

