import Navbar from "../../components/Navbar";

function ClientDashboard() {
  return (
    <div>
      {/* Navbar with client role */}
      <Navbar role="client" />

      <h2>Client Dashboard</h2>

      <p><b>Case Number:</b> CIV-2025-101</p>
      <p><b>Case Title:</b> Kumar vs State</p>
      <p><b>Court:</b> District Court, Chennai</p>
      <p><b>Current Stage:</b> Evidence</p>
      <p><b>Next Hearing Date:</b> 10 January 2026</p>
      <p><b>Hearing Purpose:</b> Examination of Witness</p>
    </div>
  );
}

export default ClientDashboard;
