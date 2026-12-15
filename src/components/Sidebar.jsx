import { CheckSquare, FolderKanban, LayoutDashboard, PanelLeftClose } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ProfileModal from "./ProfileModal";

const links = [
  { to: "/", label: "Visão geral", icon: LayoutDashboard, end: true },
  { to: "/tarefas", label: "Tarefas", icon: CheckSquare },
  { to: "/projetos", label: "Projetos", icon: FolderKanban }
];

export default function Sidebar({ profileName, onProfileChange }) {
  const [showProfile, setShowProfile] = useState(false);
  const initials = profileName?.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "U";

  return (
    <aside className="sidebar">
      <Link className="brand" to="/" aria-label="Ir para a página principal">
        <div className="brand-mark"><CheckSquare size={21} /></div>
        <span>task<span className="brand-accent">flow</span></span>
      </Link>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Navegação principal">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} title={label} aria-label={label} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon"><PanelLeftClose size={17} /></div>
          <strong>Organize seu dia</strong>
          <p>Pequenos passos levam a grandes resultados.</p>
        </div>
        <button className="profile-row" type="button" onClick={() => setShowProfile(true)} aria-label="Editar perfil">
          <div className="avatar avatar-purple">{initials}</div>
          <div className="profile-copy"><strong>{profileName || "Seu perfil"}</strong><span>Editar perfil</span></div>
          <span className="online-dot" aria-hidden="true" />
        </button>
      </div>
      {showProfile && <ProfileModal profileName={profileName} onSave={(name) => { onProfileChange(name); setShowProfile(false); }} onCancel={() => setShowProfile(false)} />}
    </aside>
  );
}
