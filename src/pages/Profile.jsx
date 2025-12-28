export default function Profile() {
  return (
    <div className="page">
      <h3>My Profile</h3>

      <div className="profile-card">
        <p><b>Name:</b> LocalCart User</p>
        <p><b>Email:</b> user@localcart.com</p>
        <p><b>Phone:</b> +91 98765 43210</p>
        <p><b>Location:</b> Chennai</p>

        <button onClick={() => alert("Edit profile coming soon")}>
          Edit Profile
        </button>
      </div>
    </div>
  );
}
