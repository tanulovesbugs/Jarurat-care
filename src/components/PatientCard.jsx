import React from "react";


export default function PatientCard({ patient, onView }) {
return (
<div className="bg-white shadow rounded p-4 flex flex-col justify-between">
<div>
<h3 className="font-semibold text-lg">{patient.name}</h3>
<p className="text-sm text-gray-600">Age: {patient.age}</p>
<p className="text-sm text-gray-600">Contact: {patient.contact}</p>
</div>


<div className="mt-4 flex gap-2">
<button onClick={onView} className="px-3 py-1 bg-indigo-600 text-white rounded hover:opacity-90">
View Details
</button>
</div>
</div>
);
}