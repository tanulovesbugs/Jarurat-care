import React, { useEffect, useState } from "react";

const PatientsPage = () => {
  const [patients, setPatients] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await fetch("/api/patients"); // your API endpoint
        const data = await res.json();
        const mapped = data.map(patient => ({
          id: patient.id,
          name: patient.name,
          age: patient.age,
        }));
        setPatients(mapped);
      } catch (err) {
        setError(err.message || "Failed to fetch");
      }
    };

    fetchPatients();
  }, []);

  return (
    <div>
      <h1>Patients</h1>
      {error && <p>{error}</p>}
      <ul>
        {patients.map(patient => (
          <li key={patient.id}>{patient.name} - {patient.age}</li>
        ))}
      </ul>
    </div>
  );
};

export default PatientsPage;
