import { Bell, CheckSquare } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import formatDate from "../utils/formatDate";

const titles = {
  "/": "Visão geral",
  "/tarefas": "Tarefas",
  "/projetos": "Projetos"
};

export default function Header({ profileName, tasks = [] }) {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [readNotifications, setReadNotifications] = useState([]);
  const base = "/" + location.pathname.split("/")[1];
  const title = titles[location.pathname] || (base === "/tarefas" ? "Detalhes da tarefa" : base === "/projetos" ? "Detalhes do projeto" : "TaskFlow");
  const initials = profileName?.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "U";
  const today = formatDate(new Date());
  const todayKey = new Date().toISOString().slice(0, 10);
  const notifications = tasks
    .filter((task) => task.status !== "done")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const unreadCount = notifications.filter((task) => !readNotifications.includes(task.id)).length;

  const toggleNotifications = () => {
    setShowNotifications((current) => !current);
    if (!showNotifications) {
      setReadNotifications(notifications.map((task) => task.id));
    }
  };

  return (
    <header className="topbar">
      <Link className="mobile-brand" to="/" aria-label="Ir para a página principal"><span className="brand-mark"><CheckSquare size={17} /></span> taskflow</Link>
      <div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{title}</strong></div>
      <div className="topbar-actions">
        <span className="today-label">{today}</span>
        <div className="notifications">
          <button className="icon-button" type="button" aria-label="Notificações" title="Notificações" aria-expanded={showNotifications} onClick={toggleNotifications}>
            <Bell size={19} />
            {unreadCount > 0 && <i />}
          </button>
          {showNotifications && (
            <div className="notifications-panel" role="dialog" aria-label="Notificações">
              <div className="notifications-heading"><strong>Notificações</strong><span>{notifications.length}</span></div>
              {notifications.length ? (
                <div className="notifications-list">
                  {notifications.map((task) => {
                    const isOverdue = task.dueDate < todayKey;
                    return (
                      <Link key={task.id} className="notification-item" to={`/tarefas/${task.id}`} onClick={() => setShowNotifications(false)}>
                        <span className={`notification-status ${isOverdue ? "overdue" : ""}`} />
                        <div><strong>{task.title}</strong><span>{isOverdue ? "Prazo vencido" : `Prazo: ${formatDate(task.dueDate)}`}</span></div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="notifications-empty">Nenhuma pendência no momento.</div>
              )}
            </div>
          )}
        </div>
        <div className="avatar avatar-purple top-avatar" aria-label={profileName || "Perfil"} title={profileName || "Perfil"}>{initials}</div>
      </div>
    </header>
  );
}
