import { useState } from 'react'
import { ArrowUpRight, CalendarDays, FolderKanban, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import EmptyState from '../components/EmptyState'
import ProjectForm from '../components/ProjectForm'
import projectProgress from '../utils/projectProgress'
import formatDate from '../utils/formatDate'

export default function Projects ({ projects, tasks, onAdd }) {
  const [showForm, setShowForm] = useState(false)
  function createProject (project) { onAdd(project); setShowForm(false) }

  return (
    <>
      <PageHeader eyebrow='PLANEJAMENTO' title='Projetos' description='Acompanhe os projetos e veja como as entregas estão evoluindo.' action={<button className='button button-primary' onClick={() => setShowForm(true)}><Plus size={17} /> Novo projeto</button>} />
      {projects.length
        ? <div className='projects-grid'>{projects.map((project) => {
          const related = tasks.filter((task) => task.projectId === project.id)
          const done = related.filter((task) => task.status === 'done').length
          const progress = projectProgress(project.id, tasks)
          return (
            <Link to={`/projetos/${project.id}`} className='project-card panel' key={project.id}>
              <div className='project-card-top'><div className={`project-symbol ${project.color}`}><FolderKanban size={20} /></div><ArrowUpRight size={18} className='muted-icon' /></div>
              <h2>{project.name}</h2><p>{project.description}</p>
              <div className='project-card-meta'><span>{related.length} tarefas</span><span>{done} concluídas</span></div>
              <div className='progress-track large'><i style={{ width: `${progress}%` }} /></div>
              <div className='project-card-bottom'><strong>{progress}% concluído</strong><span><CalendarDays size={14} /> {formatDate(project.dueDate)}</span></div>
            </Link>
          )
        })}
          </div>
        : <EmptyState title='Nenhum projeto cadastrado' description='Os projetos aparecerão aqui quando forem adicionados.' />}
      {showForm && <ProjectForm onSubmit={createProject} onCancel={() => setShowForm(false)} />}
    </>
  )
}
