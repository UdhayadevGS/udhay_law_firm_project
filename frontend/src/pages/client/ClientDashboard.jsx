// Import React library
import React from "react";

// Import Navbar component
import Navbar from "../../components/Navbar";

// Import CSS file for client dashboard
import "../../styles/client.css";


// Create ClientDashboard component
function ClientDashboard() {


  // Example cases
  // In a real system this would come from a database
  var cases = [

    {
      id: "CIV101",
      title: "Kumar vs State",
      stage: "Evidence",
      document: "evidence.pdf"
    },

    {
      id: "CIV102",
      title: "Ravi vs Bank",
      stage: "Trial",
      document: "contract.pdf"
    }

  ];


  // JSX UI
  return(

    <div className="client-container">

      {/* Navbar with client role */}
      <Navbar role="client" />

      {/* Dashboard heading */}
      <h2>Client Dashboard</h2>


      {/* Case table */}

      <table className="client-table">

        <thead>

          <tr>

            <th>Case ID</th>
            <th>Case Title</th>
            <th>Stage</th>
            <th>Document</th>

          </tr>

        </thead>


        <tbody>

          {/* Loop through all cases */}

          {cases.map(function(c){

            return(

              <tr key={c.id}>

                <td>{c.id}</td>

                <td>{c.title}</td>

                <td>{c.stage}</td>

                <td>{c.document}</td>

              </tr>

            )

          })}

        </tbody>

      </table>

    </div>

  );

}


// Export component so router can use it
export default ClientDashboard;