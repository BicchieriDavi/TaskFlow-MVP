import { useState } from "react";
import { X } from "lucide-react";
import DateInput from "./DateInput";
import { parseDateInput } from "../utils/formatDate";

export default function TaskForm({ projects, onSubmit, onCancel, profileName }) {
  const [form, setForm] = useState({ title: "", description: "", status: "todo", priority: "medium", projectId: String(projects[0]?.id || ""), dueDate: "", assignee: profileName || "Você" });
  const [error, setError] = useState("");
  const change = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  function submit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.projectId) {
      setError("Preencha o título e selecione um projeto.");
      return;
    }
    const dueDate = parseDateInput(form.dueDate);
    if (!dueDate) {
      setError("Informe uma data válida no formato dd/mm/yyyy.");
      return;
    }
    onSubmit({ ...form, title: form.title.trim(), projectId: Number(form.projectId), dueDate });
  }
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="form-modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="form-modal-head"><div><div className="eyebrow">NOVA ATIVIDADE</div><h2 id="form-title">Criar tarefa</h2></div><button className="modal-close static" onClick={onCancel} aria-label="Fechar"><X size={18} /></button></div>
        <form onSubmit={submit}>
          <label>Título da tarefa<input name="title" value={form.title} onChange={change} placeholder="Ex.: Revisar documentação" autoFocus /></label>
          <label>Descrição<textarea name="description" value={form.description} onChange={change} placeholder="Descreva o que precisa ser feito..." rows="3" /></label>
          <div className="form-grid">
            <label>Projeto<select name="projectId" value={form.projectId} onChange={change}>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select></label>
            <DateInput label="Data de entrega" name="dueDate" value={form.dueDate} onChange={(dueDate) => setForm((current) => ({ ...current, dueDate }))} />
            <label>Prioridade<select name="priority" value={form.priority} onChange={change}><option value="low">Baixa</option><option value="medium">Média</option><option value="high">Alta</option></select></label>
            <label>Status<select name="status" value={form.status} onChange={change}><option value="todo">A fazer</option><option value="in_progress">Em andamento</option><option value="done">Concluída</option></select></label>
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <div className="modal-actions"><button type="button" className="button button-secondary" onClick={onCancel}>Cancelar</button><button type="submit" className="button button-primary">Criar tarefa</button></div>
        </form>
      </section>
    </div>
  );
}
