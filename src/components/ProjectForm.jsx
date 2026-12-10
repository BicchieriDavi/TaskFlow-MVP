import { useState } from "react";
import { X } from "lucide-react";
import DateInput from "./DateInput";
import { parseDateInput } from "../utils/formatDate";

export default function ProjectForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({ name: "", description: "", dueDate: "", color: "violet" });
  const [error, setError] = useState("");

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    if (!form.name.trim()) {
      setError("Preencha o nome do projeto.");
      return;
    }
    const dueDate = parseDateInput(form.dueDate);
    if (!dueDate) {
      setError("Informe um prazo válido no formato dd/mm/yyyy.");
      return;
    }
    onSubmit({ ...form, name: form.name.trim(), description: form.description.trim(), dueDate });
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="form-modal" role="dialog" aria-modal="true" aria-labelledby="project-form-title">
        <div className="form-modal-head">
          <div><div className="eyebrow">PLANEJAMENTO</div><h2 id="project-form-title">Criar projeto</h2></div>
          <button className="modal-close static" type="button" onClick={onCancel} aria-label="Fechar"><X size={18} /></button>
        </div>
        <form onSubmit={submit}>
          <label>Nome do projeto
            <input name="name" value={form.name} onChange={change} placeholder="Ex.: Novo site" autoFocus maxLength={80} />
          </label>
          <label>Descrição
            <textarea name="description" value={form.description} onChange={change} placeholder="Qual é o objetivo deste projeto?" rows="3" maxLength={240} />
          </label>
          <div className="form-grid">
            <DateInput label="Prazo final" name="dueDate" value={form.dueDate} onChange={(dueDate) => setForm((current) => ({ ...current, dueDate }))} />
            <label>Cor
              <select name="color" value={form.color} onChange={change}>
                <option value="violet">Violeta</option>
                <option value="blue">Azul</option>
                <option value="orange">Laranja</option>
              </select>
            </label>
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <div className="modal-actions">
            <button type="button" className="button button-secondary" onClick={onCancel}>Cancelar</button>
            <button type="submit" className="button button-primary">Criar projeto</button>
          </div>
        </form>
      </section>
    </div>
  );
}
