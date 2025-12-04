import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="min-h-screen bg-soft text-gray-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* future routes: /campaign/:id, /donate, /login, /dashboard */}
        </Routes>
      </main>
      <footer className="bg-white border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-sm text-gray-500 flex justify-between">
          <div>© {new Date().getFullYear()} VidaSolidária</div>
          <div>ODS 3 — Saúde e Bem-estar</div>
        </div>
      </footer>
    </div>
  );
}
