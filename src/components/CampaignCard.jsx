import React from "react";

export default function CampaignCard({ campaign, onDonate }) {
  const progress = Math.min(
    100,
    Math.round((campaign.collected / campaign.target) * 100)
  );
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden flex flex-col">
      <img
        src={campaign.image}
        alt={campaign.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-lg">{campaign.title}</h3>
        <p className="text-sm text-gray-600 mt-2 flex-1">{campaign.short}</p>

        <div className="mt-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>Meta: R$ {campaign.target.toLocaleString("pt-BR")}</div>
            <div>
              Arrecadado: R$ {campaign.collected.toLocaleString("pt-BR")}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mt-2 overflow-hidden">
            <div
              className="h-3 rounded-full"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #ff7a7a, #1abc9c)",
              }}
            ></div>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="text-xs text-gray-500">{progress}%</div>
            <div className="flex gap-2">
              <button
                onClick={() => onDonate(campaign)}
                className="px-3 py-1 bg-primary text-white rounded-md text-sm font-semibold"
              >
                Doar
              </button>
              <button className="px-3 py-1 border rounded-md text-sm">
                Detalhes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
