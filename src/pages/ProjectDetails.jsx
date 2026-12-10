import { ArrowLeft, CalendarDays, FolderKanban } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import TaskItem from '../components/TaskItem'
import EmptyState from '../components/EmptyState'
import projectProgress from '../utils/projectProgress'
import formatDate from '../utils/formatDate'

export default function ProjectDetails ({ projects, tasks }) {
  const { id } = useParams()
  const project = projects.find((item) => item.id === Number(id))
  if (!project) return <><PageHeader title='Projeto não encontrado' description='Não foi possível localizar este projeto.' /><Link to='/projetos' className='button button-secondary'><ArrowLeft size={16} /> Voltar para projetos</Link></>
  const related = tasks.filter((task) => task.projectId === project.id)
  const progress = projectProgress(project.id, tasks)
  return (
    <>
      <PageHeader eyebrow='DETALHES DO PROJETO' title={project.name} description={project.description} action={<Link to='/projetos' className='button button-secondary'><ArrowLeft size={16} /> Voltar</Link>} />
      <section className='panel project-detail-summary'><div className={`project-symbol ${project.color}`}><FolderKanban size={22} /></div><div className='project-summary-copy'><strong>Progresso do projeto</strong><span>{progress}% concluído</span><div className='progress-track large'><i style={{ width: `${progress}%` }} /></div></div><div className='project-deadline'><CalendarDays size={17} /><div><span>Prazo final</span><strong>{formatDate(project.dueDate)}</strong></div></div></section>
      <section className='panel tasks-panel project-task-panel'><div className='panel-heading'><div><h2>Tarefas do projeto</h2><p>{related.length} atividades vinculadas a este projeto.</p></div></div>{related.length ? <div className='task-list'>{related.map((task) => <TaskItem key={task.id} task={task} projectName={project.name} />)}</div> : <EmptyState title='Projeto sem tarefas' description='Não existem atividades vinculadas a este projeto.' />}</section>
    </>
  )
}
