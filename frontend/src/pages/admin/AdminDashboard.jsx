import React from "react";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import "../../styles/admin.css";

function AdminDashboard() {

  // useState stores the case id value
  const caseIdState = useState("");
  const caseId = caseIdState[0];            // current case id
  const changeCaseId = caseIdState[1];      // function to update case id


  // useState stores the case title
  const caseTitleState = useState("");
  const caseTitle = caseTitleState[0];      // current title
  const changeCaseTitle = caseTitleState[1];// function to update title


  // store case stage
  const stageState = useState("Investigation");
  const stage = stageState[0];
  const changeStage = stageState[1];


  // store document name
  const docState = useState("");
  const documentName = docState[0];
  const changeDocument = docState[1];


  // store all cases
  const casesState = useState([
    { id:"CIV101", title:"Kumar vs State", stage:"Evidence", document:"evidence.pdf"},
    { id:"CIV102", title:"Ravi vs Bank", stage:"Trial", document:"contract.pdf"}
  ]);

  const cases = casesState[0];              // list of cases
  const updateCases = casesState[1];        // function to update list


  // show table or not
  const showState = useState(false);
  const showCases = showState[0];
  const changeShow = showState[1];


  // create new case
  function createCase(){

    if(caseId === "" || caseTitle === ""){
      alert("Enter Case ID and Title");
      return;
    }

    var newCase = {
      id: caseId,
      title: caseTitle,
      stage: "Investigation",
      document: "None"
    };

    updateCases(cases.concat(newCase));

    alert("Case created");

    changeCaseId("");
    changeCaseTitle("");
  }


  // update case stage
  function updateStage(){

    var updated = [];

    for(var i=0;i<cases.length;i++){

      if(cases[i].id === caseId){

        updated.push({
          id:cases[i].id,
          title:cases[i].title,
          stage:stage,
          document:cases[i].document
        });

      }
      else{
        updated.push(cases[i]);
      }

    }

    updateCases(updated);

    alert("Stage updated");
  }


  // upload document
  function uploadDocument(){

    var updated = [];

    for(var i=0;i<cases.length;i++){

      if(cases[i].id === caseId){

        updated.push({
          id:cases[i].id,
          title:cases[i].title,
          stage:cases[i].stage,
          document:documentName
        });

      }
      else{
        updated.push(cases[i]);
      }

    }

    updateCases(updated);

    alert("Document uploaded");

  }


  // show cases table
  function viewCases(){
    changeShow(true);
  }



  return(

    <div className="admin-container">

      <Navbar role="admin"/>

      <h2>Admin Dashboard</h2>


      <div className="section">

        <h3>Create Case</h3>

        <input
        type="text"
        placeholder="Case ID"
        value={caseId}
        onChange={function(e){changeCaseId(e.target.value)}}
        />

        <input
        type="text"
        placeholder="Case Title"
        value={caseTitle}
        onChange={function(e){changeCaseTitle(e.target.value)}}
        />

        <button onClick={createCase}>Create</button>

      </div>



      <div className="section">

        <h3>Update Stage</h3>

        <input
        type="text"
        placeholder="Case ID"
        value={caseId}
        onChange={function(e){changeCaseId(e.target.value)}}
        />

        <select
        value={stage}
        onChange={function(e){changeStage(e.target.value)}}
        >

          <option>Investigation</option>
          <option>Evidence</option>
          <option>Trial</option>
          <option>Closed</option>

        </select>

        <button onClick={updateStage}>Update</button>

      </div>



      <div className="section">

        <h3>Upload Document</h3>

        <input
        type="text"
        placeholder="Case ID"
        value={caseId}
        onChange={function(e){changeCaseId(e.target.value)}}
        />

        <input
        type="text"
        placeholder="Document Name"
        value={documentName}
        onChange={function(e){changeDocument(e.target.value)}}
        />

        <button onClick={uploadDocument}>Upload</button>

      </div>



      <div className="section">

        <h3>View All Cases</h3>

        <button onClick={viewCases}>Show Cases</button>

      </div>



      {showCases &&

      <table className="case-table">

        <thead>

          <tr>
            <th>Case ID</th>
            <th>Case Title</th>
            <th>Stage</th>
            <th>Document</th>
          </tr>

        </thead>

        <tbody>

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

      }

    </div>

  );

}

export default AdminDashboard;