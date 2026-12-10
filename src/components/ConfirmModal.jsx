import { AlertTriangle, X } from 'lucide-react'
export default function ConfirmModal ({ title, description, onCancel, onConfirm }) {
  return (
    <div className='modal-backdrop' role='presentation' onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className='confirm-modal' role='dialog' aria-modal='true' aria-labelledby='confirm-title'>
        <button className='modal-close' onClick={onCancel} aria-label='Fechar'><X size={18} /></button>
        <div className='modal-warning'><AlertTriangle size={22} /></div>
        <h2 id='confirm-title'>{title}</h2><p>{description}</p>
        <div className='modal-actions'><button className='button button-secondary' onClick={onCancel}>Cancelar</button><button className='button button-danger' onClick={onConfirm}>Excluir</button></div>
      </section>
    </div>
  )
}
