import React from "react";
import { useEffect, useState } from "react";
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
  const casesState = useState([]);

  const cases = casesState[0];              // list of cases
  const updateCases = casesState[1];        // function to update list


  // store all documents
  const documentsState = useState([]);
  const documents = documentsState[0];
  const updateDocuments = documentsState[1];


  // store case requests
  const requestsState = useState([]);
  const caseRequests = requestsState[0];
  const updateCaseRequests = requestsState[1];


  // show table or not
  const showState = useState(false);
  const showCases = showState[0];
  const changeShow = showState[1];


  const requestShowState = useState(false);
  const showRequests = requestShowState[0];
  const changeShowRequests = requestShowState[1];


  useEffect(function(){

    var storedCases = JSON.parse(localStorage.getItem("cases"));
    var storedDocuments = JSON.parse(localStorage.getItem("documents"));
    var storedRequests = JSON.parse(localStorage.getItem("caseRequests"));

    if(storedCases && storedCases.length > 0){
      updateCases(storedCases);
    }
    else{
      var defaultCases = [
        {
          id:"CIV101",
          title:"Kumar vs State",
          stage:"Evidence",
          hearingDate:"2026-04-10",
          court:"Chennai District Court",
          advocate:"Adv. Meera",
          status:"Active",
          document:"evidence.pdf"
        },
        {
          id:"CIV102",
          title:"Ravi vs Bank",
          stage:"Trial",
          hearingDate:"2026-04-18",
          court:"Madurai Civil Court",
          advocate:"Adv. Suresh",
          status:"Documents Pending",
          document:"contract.pdf"
        }
      ];

      updateCases(defaultCases);
      localStorage.setItem("cases", JSON.stringify(defaultCases));
    }

    if(storedDocuments && storedDocuments.length > 0){
      updateDocuments(storedDocuments);
    }
    else{
      var defaultDocuments = [
        { id:1, caseId:"CIV101", name:"evidence.pdf", type:"Case File", uploadDate:"2026-03-15", status:"Uploaded" },
        { id:2, caseId:"CIV102", name:"contract.pdf", type:"Case File", uploadDate:"2026-03-18", status:"Uploaded" }
      ];

      updateDocuments(defaultDocuments);
      localStorage.setItem("documents", JSON.stringify(defaultDocuments));
    }

    if(storedRequests && storedRequests.length > 0){
      updateCaseRequests(storedRequests);
    }
    else{
      localStorage.setItem("caseRequests", JSON.stringify([]));
    }

  }, []);


  useEffect(function(){
    localStorage.setItem("cases", JSON.stringify(cases));
  }, [cases]);


  useEffect(function(){
    localStorage.setItem("documents", JSON.stringify(documents));
  }, [documents]);


  useEffect(function(){
    localStorage.setItem("caseRequests", JSON.stringify(caseRequests));
  }, [caseRequests]);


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
      hearingDate: "2026-04-25",
      court: "Chennai District Court",
      advocate: "Adv. Meera",
      status: "Active",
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
          hearingDate:cases[i].hearingDate,
          court:cases[i].court,
          advocate:cases[i].advocate,
          status:cases[i].status,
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

    if(caseId === "" || documentName === ""){
      alert("Enter Case ID and Document Name");
      return;
    }

    var updated = [];

    for(var i=0;i<cases.length;i++){

      if(cases[i].id === caseId){

        updated.push({
          id:cases[i].id,
          title:cases[i].title,
          stage:cases[i].stage,
          hearingDate:cases[i].hearingDate,
          court:cases[i].court,
          advocate:cases[i].advocate,
          status:cases[i].status,
          document:documentName
        });

      }
      else{
        updated.push(cases[i]);
      }

    }

    updateCases(updated);

    var newDocument = {
      id: Date.now(),
      caseId: caseId,
      name: documentName,
      type: "Case File",
      uploadDate: new Date().toISOString().split("T")[0],
      status: "Uploaded"
    };

    updateDocuments(documents.concat(newDocument));

    alert("Document uploaded");

    changeDocument("");

  }


  // show cases table
  function viewCases(){
    changeShow(true);
  }


  function viewRequests(){
    changeShowRequests(true);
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


      <div className="section">

        <h3>View Case Requests</h3>

        <button onClick={viewRequests}>Show Requests</button>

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


      {showRequests &&

      <table className="case-table">

        <thead>

          <tr>
            <th>Client Name</th>
            <th>Client Email</th>
            <th>Title</th>
            <th>Category</th>
            <th>Court</th>
            <th>Urgency</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {caseRequests.map(function(request){

            return(
              <tr key={request.id}>
                <td>{request.clientName}</td>
                <td>{request.clientEmail}</td>
                <td>{request.title}</td>
                <td>{request.category}</td>
                <td>{request.court}</td>
                <td>{request.urgency}</td>
                <td>{request.status}</td>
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
