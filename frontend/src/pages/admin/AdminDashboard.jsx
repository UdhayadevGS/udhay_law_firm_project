import Navbar from "../../components/Navbar";

function AdminDashboard() {
  return (
    <div>
      {/* Navbar with admin role */}
      <Navbar role="admin" />

      <h2>Admin Dashboard</h2>

      <h3>Case Management</h3>
      <ul>
        <li>Create New Case</li>
        <li>Assign Case Number</li>
        <li>Update Case Stage</li>
        <li>Schedule Hearing</li>
        <li>Upload Legal Documents</li>
      </ul>
    </div>
  );
}

export default AdminDashboard;
