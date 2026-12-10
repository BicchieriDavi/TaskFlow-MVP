import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function NotFound () {
  return <div className='not-found'><div className='not-found-icon'><Compass size={30} /></div><div className='not-found-code'>404</div><h1>Página não encontrada</h1><p>O endereço que você tentou acessar não existe ou foi movido.</p><Link to='/' className='button button-primary'><ArrowLeft size={17} /> Voltar ao início</Link></div>
}
