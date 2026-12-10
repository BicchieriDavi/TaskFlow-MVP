export default function projectProgress (projectId, tasks) {
  const related = tasks.filter((task) => task.projectId === projectId)
  if (!related.length) return 0
  const completed = related.filter((task) => task.status === 'done').length
  return Math.round((completed / related.length) * 100)
}
