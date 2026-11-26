import { MapPin } from "lucide-react";

function InstitutoAvancarLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="44" height="44" rx="10" fill="#4F46E5" />
        <path
          d="M22 12C22 12 14 14 14 22V30C14 30 18 28 22 28C26 28 30 30 30 30V22C30 14 22 12 22 12Z"
          fill="white"
          opacity="0.15"
        />
        <path
          d="M22 14C22 14 15.5 15.5 15.5 22V29C15.5 29 18.5 27.5 22 27.5V14Z"
          fill="white"
          opacity="0.9"
        />
        <path
          d="M22 14C22 14 28.5 15.5 28.5 22V29C28.5 29 25.5 27.5 22 27.5V14Z"
          fill="white"
          opacity="0.6"
        />
        <line
          x1="22"
          y1="14"
          x2="22"
          y2="27.5"
          stroke="#4F46E5"
          strokeWidth="1"
          opacity="0.4"
        />
        <circle cx="33" cy="11" r="6" fill="#A5B4FC" />
        <path
          d="M33 14V9M33 9L31 11M33 9L35 11"
          stroke="#4F46E5"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div>
        <p className="text-sm font-semibold text-foreground leading-tight">
          Instituto Avançar
        </p>
        <p className="text-xs text-muted-foreground leading-tight">
          Reforço Escolar Particular
        </p>
      </div>
    </div>
  );
}

export function Header() {
  return (
    <div className="mb-8 flex items-start justify-between gap-4 flex-wrap">
      <div>
        <h1 className="text-3xl font-semibold text-foreground mb-2">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          Bem-vindo, Prof. Eduardo! Aqui está o resumo do seu reforço escolar.
        </p>
      </div>

      <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 shadow-sm">
        <InstitutoAvancarLogo />
        <div className="w-px h-10 bg-border mx-1" />
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>São Paulo, SP</span>
        </div>
      </div>
    </div>
  );
}
