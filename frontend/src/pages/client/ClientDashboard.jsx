import React, { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Home from "./Home";
import Hearings from "./Hearings";
import Documents from "./Documents";
import CaseRequest from "./CaseRequest";
import MyCases from "./MyCases";
import "../../styles/clientdashboard.css";

function ClientDashboard() {
  const navigate = useNavigate();

  const [clientName, setClientName] = useState(function () {
    return localStorage.getItem("clientName") || "Vishal Client";
  });
  const [clientEmail, setClientEmail] = useState(function () {
    return localStorage.getItem("loggedInClientEmail") || "client@gmail.com";
  });
  const [cases, setCases] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [caseRequests, setCaseRequests] = useState([]);

  const cleanClientEmail = clientEmail.trim().toLowerCase();

  const myCases = cases.filter(function (singleCase) {
    if (!singleCase.clientEmail) {
      return true;
    }

    return singleCase.clientEmail.trim().toLowerCase() === cleanClientEmail;
  });

  const myDocuments = documents.filter(function (singleDocument) {
    if (!singleDocument.clientEmail) {
      return true;
    }

    return singleDocument.clientEmail.trim().toLowerCase() === cleanClientEmail;
  });

  const myCaseRequests = caseRequests.filter(function (singleRequest) {
    if (!singleRequest.clientEmail) {
      return false;
    }

    return singleRequest.clientEmail.trim().toLowerCase() === cleanClientEmail;
  });

  useEffect(function () {
    const storedName = localStorage.getItem("clientName");
    const storedEmail = localStorage.getItem("loggedInClientEmail");
    const storedCases = JSON.parse(localStorage.getItem("cases"));
    const storedDocuments = JSON.parse(localStorage.getItem("documents"));
    const storedRequests = JSON.parse(localStorage.getItem("caseRequests"));

    if (storedName) {
      setClientName(storedName);
    }

    if (storedEmail) {
      setClientEmail(storedEmail);
    }

    if (storedCases && storedCases.length > 0) {
      setCases(storedCases);
    } else {
      const defaultCases = [
        {
          id: "CIV101",
          title: "Kumar vs State",
          stage: "Evidence",
          hearingDate: "2026-04-10",
          court: "Chennai District Court",
          advocate: "Adv. Meera",
          status: "Active"
        },
        {
          id: "CIV102",
          title: "Ravi vs Bank",
          stage: "Trial",
          hearingDate: "2026-04-18",
          court: "Madurai Civil Court",
          advocate: "Adv. Suresh",
          status: "Documents Pending"
        }
      ];

      setCases(defaultCases);
      localStorage.setItem("cases", JSON.stringify(defaultCases));
    }

    if (storedDocuments && storedDocuments.length > 0) {
      setDocuments(storedDocuments);
    } else {
      const defaultDocuments = [
        {
          id: 1,
          name: "ID Proof.pdf",
          type: "Identity",
          uploadDate: "2026-03-15",
          status: "Verified"
        },
        {
          id: 2,
          name: "Property Papers.pdf",
          type: "Case File",
          uploadDate: "2026-03-18",
          status: "Under Review"
        }
      ];

      setDocuments(defaultDocuments);
      localStorage.setItem("documents", JSON.stringify(defaultDocuments));
    }

    if (storedRequests && storedRequests.length > 0) {
      const updatedRequests = storedRequests.map(function (singleRequest) {
        const requestEmail = singleRequest.clientEmail
          ? singleRequest.clientEmail.trim().toLowerCase()
          : "";

        if (
          requestEmail === "" ||
          requestEmail === "client@gmail.com"
        ) {
          return {
            ...singleRequest,
            clientEmail: storedEmail ? storedEmail.trim().toLowerCase() : cleanClientEmail
          };
        }

        return {
          ...singleRequest,
          clientEmail: requestEmail
        };
      });

      setCaseRequests(updatedRequests);
      localStorage.setItem("caseRequests", JSON.stringify(updatedRequests));
    } else {
      localStorage.setItem("caseRequests", JSON.stringify([]));
    }
  }, []);

  useEffect(function () {
    localStorage.setItem("cases", JSON.stringify(cases));
  }, [cases]);

  useEffect(function () {
    localStorage.setItem("documents", JSON.stringify(documents));
  }, [documents]);

  useEffect(function () {
    localStorage.setItem("caseRequests", JSON.stringify(caseRequests));
  }, [caseRequests]);

  function handleLogout() {
    localStorage.removeItem("role");
    navigate("/login");
  }

  return (
    <div className="dashboard">
      <Sidebar
        clientName={clientName}
        cases={myCases}
        documents={myDocuments}
        caseRequests={myCaseRequests}
        onLogout={handleLogout}
      />

      <div className="content">
        <Routes>
          <Route
            index
            element={
              <Home
                clientName={clientName}
                clientEmail={clientEmail}
                cases={myCases}
                caseRequests={myCaseRequests}
              />
            }
          />
          <Route
            path="my-cases"
            element={
              <MyCases
                cases={myCases}
                caseRequests={myCaseRequests}
                clientEmail={clientEmail}
              />
            }
          />
          <Route
            path="hearings"
            element={<Hearings cases={myCases} clientName={clientName} />}
          />
          <Route
            path="documents"
            element={
              <Documents
                cases={myCases}
                setCases={setCases}
                documents={myDocuments}
                setDocuments={setDocuments}
                clientName={clientName}
                clientEmail={clientEmail}
              />
            }
          />
          <Route
            path="case-request"
            element={
              <CaseRequest
                clientName={clientName}
                clientEmail={clientEmail}
                caseRequests={caseRequests}
                setCaseRequests={setCaseRequests}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default ClientDashboard;
