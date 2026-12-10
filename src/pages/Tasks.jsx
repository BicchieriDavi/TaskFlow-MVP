import { useState } from 'react'
import { Plus, Search, SlidersHorizontal } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import TaskItem from '../components/TaskItem'
import EmptyState from '../components/EmptyState'
import TaskForm from '../components/TaskForm'
import ConfirmModal from '../components/ConfirmModal'

export default function Tasks ({ tasks, projects, onAdd, onDelete, profileName }) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const filtered = tasks.filter((task) => {
    const matchesQuery = `${task.title} ${task.description}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (status === 'all' || task.status === status)
  })
  function createTask (task) { onAdd(task); setShowForm(false) }
  return (
    <>
      <PageHeader eyebrow='ORGANIZAÇÃO' title='Todas as tarefas' description='Gerencie suas atividades e acompanhe o progresso.' action={<button className='button button-primary' onClick={() => setShowForm(true)}><Plus size={17} /> Nova tarefa</button>} />
      <section className='panel listing-panel'>
        <div className='filter-toolbar'>
          <div className='search-box'><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder='Buscar tarefa...' aria-label='Buscar tarefa' /></div>
          <div className='filter-select'><SlidersHorizontal size={16} /><select value={status} onChange={(event) => setStatus(event.target.value)} aria-label='Filtrar por status'><option value='all'>Todos os status</option><option value='todo'>A fazer</option><option value='in_progress'>Em andamento</option><option value='done'>Concluídas</option></select></div>
        </div>
        <div className='list-summary'><strong>{filtered.length} {filtered.length === 1 ? 'tarefa encontrada' : 'tarefas encontradas'}</strong><span>Ordenadas pelas mais recentes</span></div>
        {filtered.length ? <div className='task-list'>{filtered.map((task) => <div className='task-list-wrapper' key={task.id}><TaskItem task={task} projectName={projects.find((p) => p.id === task.projectId)?.name} /><button className='delete-inline' title='Excluir tarefa' aria-label={`Excluir ${task.title}`} onClick={() => setDeleteId(task.id)}>×</button></div>)}</div> : <EmptyState title='Nenhuma tarefa encontrada' description={query ? 'Tente mudar sua busca ou remover os filtros.' : 'Ainda não há tarefas com esse status.'} />}
      </section>
      {showForm && <TaskForm projects={projects} profileName={profileName} onSubmit={createTask} onCancel={() => setShowForm(false)} />}
      {deleteId !== null && <ConfirmModal title='Excluir tarefa?' description='A tarefa será removida durante esta sessão. Não será possível desfazer.' onCancel={() => setDeleteId(null)} onConfirm={() => { onDelete(deleteId); setDeleteId(null) }} />}
    </>
  )
}
