"use client";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  ClipboardCheck,
  UserPlus,
  School,
  DollarSign,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function TutorHubLogo() {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-2.5">
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <line
            x1="18"
            y1="18"
            x2="6"
            y2="6"
            stroke="#DC2626"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.45"
          />
          <line
            x1="18"
            y1="18"
            x2="30"
            y2="6"
            stroke="#DC2626"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.45"
          />
          <line
            x1="18"
            y1="18"
            x2="6"
            y2="30"
            stroke="#DC2626"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.45"
          />
          <line
            x1="18"
            y1="18"
            x2="30"
            y2="30"
            stroke="#DC2626"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.45"
          />
          <circle cx="6" cy="6" r="3.5" fill="#DC2626" opacity="0.55" />
          <circle cx="30" cy="6" r="3.5" fill="#DC2626" opacity="0.55" />
          <circle cx="6" cy="30" r="3.5" fill="#DC2626" opacity="0.55" />
          <circle cx="30" cy="30" r="3.5" fill="#DC2626" opacity="0.55" />
          <circle cx="18" cy="18" r="7" fill="#DC2626" />
          <path
            d="M18 13.5L22.5 16L18 18.5L13.5 16L18 13.5Z"
            fill="white"
          />
          <path
            d="M15.5 17.2V20.2C15.5 20.2 16.2 21.5 18 21.5C19.8 21.5 20.5 20.2 20.5 20.2V17.2L18 18.5L15.5 17.2Z"
            fill="white"
            opacity="0.85"
          />
        </svg>

        <div className="flex items-baseline gap-0">
          <span className="text-[22px] font-semibold tracking-tight text-foreground">
            Tutor
          </span>
          <span className="text-[22px] font-bold tracking-tight text-primary">
            Hub
          </span>
        </div>
      </div>
      <p className="text-[10px] font-medium tracking-widest uppercase text-muted-foreground/70 leading-none">
        Gestão de Reforço Escolar
      </p>
    </div>
  );
}

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/alunos", icon: Users, label: "Alunos" },
  { href: "/turmas", icon: School, label: "Turmas" },
  { href: "/frequencia", icon: ClipboardCheck, label: "Frequência" },
  { href: "/mensalidades", icon: DollarSign, label: "Mensalidades" },
  { href: "/matricula", icon: UserPlus, label: "Cadastrar Aluno" },
];

export function Sidebar() {
  const pathname = usePathname();

  const isRouteActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/" || pathname === "/dashboard";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col shrink-0">
      <div className="px-6 py-5 border-b border-border">
        <Link href="/dashboard" className="block">
          <TutorHubLogo />
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isRouteActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm truncate">Prof. Eduardo</p>
            <p className="text-xs text-muted-foreground truncate">
              Administrador
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
