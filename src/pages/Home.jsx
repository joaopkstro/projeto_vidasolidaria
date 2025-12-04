import React, { useState } from "react";
import CampaignCard from "../components/CampaignCard";
import campaignsData from "../data/campaigns";

export default function Home() {
  const [campaigns, setCampaigns] = useState(campaignsData);

  function handleDonate(camp) {
    // simple mock donation modal simulation
    const amountStr = prompt(
      `Quanto você quer doar para "${camp.title}"? (R$)`
    );
    if (!amountStr) return;
    const amount = parseFloat(amountStr.replace(",", "."));
    if (isNaN(amount) || amount <= 0) {
      alert("Valor inválido");
      return;
    }
    const updated = campaigns.map((c) =>
      c.id === camp.id ? { ...c, collected: c.collected + amount } : c
    );
    setCampaigns(updated);
    alert("Obrigado pela doação!");
  }
  return (
    <div>
      <section className="mb-8">
        <div className="bg-gradient-to-r from-white to-soft rounded-lg p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold">Ajude a transformar vidas</h1>
            <p className="mt-2 text-gray-600">
              Campanhas de saúde verificadas. Doe de forma simples e acompanhe o
              impacto.
            </p>
            <div className="mt-4 flex gap-3">
              <button className="px-4 py-2 bg-accent text-white rounded-md font-semibold">
                Criar Campanha
              </button>
              <button className="px-4 py-2 border rounded-md">
                Como funciona
              </button>
            </div>
          </div>
          <div className="w-full md:w-1/3">
            <img
              src="https://images.unsplash.com/photo-1587502536263-3a3b3b8b1d2a?auto=format&fit=crop&w=800&q=60"
              alt="solidarity"
              className="rounded-lg shadow-md"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Campanhas em destaque</h2>
          <div className="text-sm text-gray-500">Total: {campaigns.length}</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((c) => (
            <CampaignCard key={c.id} campaign={c} onDonate={handleDonate} />
          ))}
        </div>
      </section>
    </div>
  );
}
