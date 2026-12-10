import { Inbox } from 'lucide-react'
export default function EmptyState ({ title = 'Nada por aqui', description = 'Não encontramos itens para exibir.' }) {
  return <div className='empty-state'><div className='empty-icon'><Inbox size={25} /></div><strong>{title}</strong><p>{description}</p></div>
}
