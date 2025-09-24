import React from "react";


export default function PatientModal({ patient, onClose }) {
return (
<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
<div className="bg-white rounded-lg w-full max-w-2xl p-6 relative">
<button
onClick={onClose}
className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl font-bold">
×
</button>
<h3 className="text-xl font-semibold mb-2">{patient.name}</h3>
<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
<div>
<p className="text-sm text-gray-600">Age</p>
<p className="font-medium">{patient.age}</p>


<p className="text-sm text-gray-600 mt-3">Contact</p>
<p className="font-medium">{patient.contact}</p>


<p className="text-sm text-gray-600 mt-3">Email</p>
<p className="font-medium">{patient.email}</p>
</div>


<div>
<p className="text-sm text-gray-600">Address</p>
<p className="font-medium">{patient.address}</p>


<p className="text-sm text-gray-600 mt-3">Company</p>
<p className="font-medium">{patient.company}</p>


<p className="text-sm text-gray-600 mt-3">Notes</p>
<p className="font-medium">{patient.notes}</p>
</div>
</div>
</div>
</div>
);
}