import React, { useState } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import PatientsPage from "./components/PatientsPage";


export default function App() {
const [page, setPage] = useState("home");


return (
<div className="min-h-screen bg-gray-50">
<Header page={page} setPage={setPage} />
<div className="py-6">
{page === "home" && <Home />}
{page === "patients" && <PatientsPage />}
{page === "about" && <About />}
</div>
<footer className="text-center py-4 text-sm text-gray-500">
Built with ❤️ — Jarurat Care Demo
</footer>
</div>
);
}