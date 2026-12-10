import { useState } from 'react'
import { ArrowLeft, CalendarDays, Pencil, Trash2 } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import StatusBadge from '../components/StatusBadge'
import ConfirmModal from '../components/ConfirmModal'
import EmptyState from '../components/EmptyState'
import formatDate from '../utils/formatDate'

export default function TaskDetails ({ tasks, projects, onUpdate, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const task = tasks.find((item) => item.id === Number(id))
  const [confirm, setConfirm] = useState(false)
  if (!task) return <><PageHeader title='Tarefa não encontrada' description='A atividade pode ter sido removida ou o endereço está incorreto.' /><EmptyState title='Não encontramos essa tarefa' description='Volte para a listagem e escolha outra atividade.' /><Link to='/tarefas' className='button button-secondary'><ArrowLeft size={16} /> Voltar para tarefas</Link></>
  const project = projects.find((item) => item.id === task.projectId)
  const nextStatus = task.status === 'todo' ? 'in_progress' : task.status === 'in_progress' ? 'done' : 'todo'
  const nextLabel = nextStatus === 'todo' ? 'Marcar como a fazer' : nextStatus === 'in_progress' ? 'Iniciar tarefa' : 'Concluir tarefa'
  return (
    <>
      <PageHeader eyebrow='DETALHES DA ATIVIDADE' title={task.title} description='Consulte as informações e atualize o andamento desta tarefa.' action={<Link to='/tarefas' className='button button-secondary'><ArrowLeft size={16} /> Voltar</Link>} />
      <section className='detail-layout'>
        <article className='panel detail-main'>
          <div className='detail-section-title'><h2>Descrição</h2><span className='detail-id'>TASK-{String(task.id).padStart(3, '0')}</span></div>
          <p className='detail-description'>{task.description || 'Nenhuma descrição informada para esta tarefa.'}</p>
          <div className='detail-divider' />
          <h3>Andamento</h3>
          <div className='detail-status-line'><StatusBadge value={task.status} /><button className='button button-secondary button-small' onClick={() => onUpdate(task.id, { status: nextStatus })}>{nextLabel}</button></div>
          <div className='detail-divider' />
          <h3>Informações</h3>
          <div className='detail-info-grid'><div><span>Projeto</span><strong>{project?.name || 'Sem projeto'}</strong></div><div><span>Responsável</span><strong>{task.assignee}</strong></div><div><span>Prioridade</span><strong><StatusBadge value={task.priority} /></strong></div><div><span>Entrega</span><strong><CalendarDays size={15} /> {formatDate(task.dueDate)}</strong></div></div>
        </article>
        <aside className='panel detail-side'><h3>Ações</h3><p>Atualize o status ou remova esta atividade.</p><button className='button button-primary full-button' onClick={() => onUpdate(task.id, { status: nextStatus })}><Pencil size={16} /> {nextLabel}</button><button className='button button-danger-outline full-button' onClick={() => setConfirm(true)}><Trash2 size={16} /> Excluir tarefa</button></aside>
      </section>
      {confirm && <ConfirmModal title='Excluir tarefa?' description='Esta tarefa será removida durante esta sessão. Não será possível desfazer.' onCancel={() => setConfirm(false)} onConfirm={() => { onDelete(task.id); navigate('/tarefas', { state: { message: 'Tarefa excluída com sucesso.' } }) }} />}
    </>
  )
}
