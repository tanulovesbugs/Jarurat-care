import React, { useState } from "react";

export default function AddPatientForm({ onAdd }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return alert("Please enter name");

    const newPatient = {
      name: name.trim(),
      age: Number(age) || Math.floor(Math.random() * 60) + 18,
      contact: contact || "-",
      email: email || "",
      address: "",
      company: "",
      notes: "Added locally",
    };

    onAdd(newPatient);

    // reset fields
    setName("");
    setAge("");
    setContact("");
    setEmail("");
  }

  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h4 className="font-semibold mb-2">Add New Patient</h4>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full name"
          className="px-3 py-2 border rounded"
        />
        <input
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Age (optional)"
          type="number"
          className="px-3 py-2 border rounded"
        />
        <input
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Contact (phone)"
          className="px-3 py-2 border rounded"
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email (optional)"
          className="px-3 py-2 border rounded"
        />
        <button
          type="submit"
          className="mt-2 px-3 py-2 bg-green-600 text-white rounded"
        >
          Add Patient
        </button>
      </form>
    </div>
  );
}
