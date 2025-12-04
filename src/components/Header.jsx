import React from "react";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
            VS
          </div>
          <div>
            <div className="font-semibold text-lg">VidaSolidária</div>
            <div className="text-xs text-gray-500 -mt-1">
              Doações para saúde, com confiança
            </div>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <a
            className="text-sm font-medium text-gray-700 hover:text-accent"
            href="#"
          >
            Início
          </a>
          <a
            className="text-sm font-medium text-gray-700 hover:text-accent"
            href="#"
          >
            Criar Campanha
          </a>
          <a
            className="px-4 py-2 bg-accent text-white rounded-md text-sm font-semibold hover:opacity-95"
            href="#"
          >
            Entrar / Cadastrar
          </a>
        </nav>
      </div>
    </header>
  );
}
