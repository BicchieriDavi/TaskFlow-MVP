const labels = { todo: "A fazer", in_progress: "Em andamento", done: "Concluída", high: "Alta", medium: "Média", low: "Baixa" };
export default function StatusBadge({ value }) {
  return <span className={`badge badge-${value}`}>{labels[value] || value}</span>;
}
