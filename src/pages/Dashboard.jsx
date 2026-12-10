import { ArrowRight, CheckCircle2, CircleDashed, Clock3, FolderKanban, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import TaskItem from '../components/TaskItem'
import EmptyState from '../components/EmptyState'
import projectProgress from '../utils/projectProgress'
import formatDate from '../utils/formatDate'

export default function Dashboard ({ tasks, projects, profileName }) {
  const completed = tasks.filter((task) => task.status === 'done').length
  const progress = tasks.filter((task) => task.status === 'in_progress').length
  const pending = tasks.filter((task) => task.status === 'todo').length
  const recent = tasks.slice(0, 5)
  const completion = tasks.length ? Math.round((completed / tasks.length) * 100) : 0
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite'
  const today = formatDate(new Date())
  return (
    <>
      <PageHeader eyebrow={today} title={`${greeting}${profileName ? `, ${profileName}` : ''} 👋`} description='Aqui está o resumo das suas tarefas e projetos.' action={<Link to='/tarefas' className='button button-primary'><Plus size={17} /> Nova tarefa</Link>} />
      <section className='stats-grid'>
        <StatCard label='Total de tarefas' value={tasks.length} note='Atividades cadastradas' icon={CircleDashed} tone='purple' />
        <StatCard label='Em andamento' value={progress} note='Atividades em progresso' icon={Clock3} tone='blue' />
        <StatCard label='Concluídas' value={completed} note={`${completion}% do total de tarefas`} icon={CheckCircle2} tone='green' />
        <StatCard label='Projetos ativos' value={projects.length} note='Projetos no workspace' icon={FolderKanban} tone='orange' />
      </section>
      <section className='dashboard-grid'>
        <div className='panel tasks-panel'>
          <div className='panel-heading'><div><h2>Atividades recentes</h2><p>Acompanhe suas tarefas mais recentes.</p></div><Link className='text-link' to='/tarefas'>Ver todas <ArrowRight size={15} /></Link></div>
          {recent.length ? <div className='task-list'>{recent.map((task) => <TaskItem key={task.id} task={task} projectName={projects.find((p) => p.id === task.projectId)?.name} />)}</div> : <EmptyState title='Nenhuma tarefa cadastrada' description='Crie sua primeira tarefa para começar.' />}
        </div>
        <div className='panel overview-panel'>
          <div className='panel-heading'><div><h2>Resumo geral</h2><p>Visão rápida das atividades.</p></div></div>
          <div className='completion-ring' style={{ '--progress': `${completion}%` }}><div><strong>{completion}%</strong><span>concluído</span></div></div>
          <div className='progress-legend'><div><span className='legend-dot dot-green' />Concluídas<strong>{completed}</strong></div><div><span className='legend-dot dot-blue' />Em andamento<strong>{progress}</strong></div><div><span className='legend-dot dot-gray' />A fazer<strong>{pending}</strong></div></div>
          <Link to='/projetos' className='overview-link'>Explorar projetos <ArrowRight size={15} /></Link>
        </div>
      </section>
      <section className='panel project-strip'>
        <div className='panel-heading'><div><h2>Seus projetos</h2><p>Continue de onde você parou.</p></div><Link className='text-link' to='/projetos'>Ver projetos <ArrowRight size={15} /></Link></div>
        <div className='mini-project-grid'>{projects.map((project) => {
          const progress = projectProgress(project.id, tasks)
          return <Link to={`/projetos/${project.id}`} className='mini-project' key={project.id}><div className={`project-symbol ${project.color}`}><FolderKanban size={18} /></div><strong>{project.name}</strong><span>{progress}% concluído</span><div className='progress-track'><i style={{ width: `${progress}%` }} /></div></Link>
        })}
        </div>
      </section>
    </>
  )
}
