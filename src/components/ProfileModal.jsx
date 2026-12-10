import { useState } from "react";
import { X } from "lucide-react";

export default function ProfileModal({ profileName, onSave, onCancel }) {
  const [name, setName] = useState(profileName || "");

  function submit(event) {
    event.preventDefault();
    onSave(name.trim());
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="form-modal profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title">
        <div className="form-modal-head">
          <div><div className="eyebrow">PERSONALIZAÇÃO</div><h2 id="profile-title">Seu perfil</h2></div>
          <button className="modal-close static" type="button" onClick={onCancel} aria-label="Fechar"><X size={18} /></button>
        </div>
        <form onSubmit={submit}>
          <label>Como devemos chamar você?
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Digite seu nome" autoFocus maxLength={60} />
          </label>
          <div className="modal-actions">
            <button type="button" className="button button-secondary" onClick={onCancel}>Cancelar</button>
            <button type="submit" className="button button-primary">Salvar perfil</button>
          </div>
        </form>
      </section>
    </div>
  );
}
