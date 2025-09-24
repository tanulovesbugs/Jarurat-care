import React from "react";


export default function Header({ page, setPage }) {
return (
<header className="bg-indigo-600 text-white shadow">
<div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-10 h-10 bg-white/20 rounded flex items-center justify-center font-bold">JC</div>
<div>
<h1 className="font-bold text-lg">Jarurat Care</h1>
<p className="text-xs text-indigo-100/90">Patient Records Dashboard</p>
</div>
</div>
<nav>
<ul className="flex gap-4">
<li>
<button onClick={() => setPage("home")} className={`py-2 px-3 rounded ${page === "home" ? "bg-indigo-800/40" : "hover:bg-white/10"}`}>
Home
</button>
</li>
<li>
<button onClick={() => setPage("patients")} className={`py-2 px-3 rounded ${page === "patients" ? "bg-indigo-800/40" : "hover:bg-white/10"}`}>
Patients
</button>
</li>
<li>
<button onClick={() => setPage("about")} className={`py-2 px-3 rounded ${page === "about" ? "bg-indigo-800/40" : "hover:bg-white/10"}`}>
About
</button>
</li>
</ul>
</nav>
</div>
</header>
);
}