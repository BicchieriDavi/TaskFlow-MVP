import { Bell, CheckSquare } from "lucide-react";
import { useLocation } from "react-router-dom";
import formatDate from "../utils/formatDate";

const titles = {
  "/": "Visão geral",
  "/tarefas": "Tarefas",
  "/projetos": "Projetos"
};

export default function Header({ profileName }) {
  const location = useLocation();
  const base = "/" + location.pathname.split("/")[1];
  const title = titles[location.pathname] || (base === "/tarefas" ? "Detalhes da tarefa" : base === "/projetos" ? "Detalhes do projeto" : "TaskFlow");
  const initials = profileName?.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "U";
  const today = formatDate(new Date());
  return (
    <header className="topbar">
      <div className="mobile-brand"><span className="brand-mark"><CheckSquare size={17} /></span> taskflow</div>
      <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{title}</strong></div>
      <div className="topbar-actions">
        <span className="today-label">{today}</span>
        <button className="icon-button" type="button" aria-label="Notificações" title="Notificações"><Bell size={19} /><i /></button>
        <div className="avatar avatar-purple top-avatar" aria-label={profileName || "Perfil"} title={profileName || "Perfil"}>{initials}</div>
      </div>
    </header>
  );
}
