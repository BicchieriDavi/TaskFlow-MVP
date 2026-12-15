import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

export default function AppLayout ({ profileName, onProfileChange, tasks }) {
  return (
    <div className='app-shell'>
      <Sidebar profileName={profileName} onProfileChange={onProfileChange} />
      <div className='main-column'>
        <Header profileName={profileName} tasks={tasks} />
        <main className='main-content'><Outlet /></main>
      </div>
    </div>
  )
}
