import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import formatDate from "../utils/formatDate";

export default function TaskItem({ task, projectName }) {
  return (
    <Link to={`/tarefas/${task.id}`} className="task-row">
      <div className={`task-check ${task.status === "done" ? "checked" : ""}`}>{task.status === "done" ? "✓" : ""}</div>
      <div className="task-main">
        <strong>{task.title}</strong>
        <span>{projectName || "Sem projeto"}</span>
      </div>
      <div className="task-priority"><StatusBadge value={task.priority} /></div>
      <div className="task-status"><StatusBadge value={task.status} /></div>
      <div className="task-date"><CalendarDays size={14} />{formatDate(task.dueDate)}</div>
      <ArrowUpRight className="task-arrow" size={16} />
    </Link>
  );
}
