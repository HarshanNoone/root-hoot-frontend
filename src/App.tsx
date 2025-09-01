import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

interface Visit {
  visitId: number;
  startDateTime: number;
  endDateTime: number;
  visitorId: number;
  name: string;
  duration: string;
}

function App() {

  const [visits, setVisits] = useState<Visit[]>([]);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

    axios
      .get(`${apiUrl}/visits`)
      .then((res) => {
        console.log("Full response:", res);
        console.log("Visitors array:", res.data.data);
        setVisits(res.data.data);
      })
      .catch((err) => console.error("Error fetching visits:", err));
  }, []);


  return (
    <>
    <h1 className="heading">Visitors Visit Information</h1>
    <div className="container">
      {visits.length === 0 ? (
        <p>No visitors found.</p>
      ) : (
        visits.map((v) => (
          <div key={v.visitId} className="card">
            <h3>{v.name}</h3>
            <p>
              <strong>Start:</strong>{" "}
              {new Date(v.startDateTime).toLocaleString()}
            </p>
            <p>
              <strong>End:</strong>{" "}
              {new Date(v.endDateTime).toLocaleString()}
            </p>
            <p>
              <strong>Duration:</strong> {v.duration}
            </p>
          </div>
        ))
      )}
    </div></>
  );
}

export default App;
