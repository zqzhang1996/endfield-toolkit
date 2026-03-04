import { NavLink, Outlet } from 'react-router-dom'
import './MainLayout.css'

function MainLayout() {
  return (
    <div className="layout">
      <nav className="sidebar">
        <div className="sidebar-title">Endfield Toolkit</div>
        <ul className="nav-list">
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              🏠 首页
            </NavLink>
          </li>
          <li>
            <NavLink to="/progression-calculator" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              📊 养成计算器
            </NavLink>
          </li>
          <li>
            <NavLink to="/timeline-editor" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              ⏱️ 时间轴编辑器
            </NavLink>
          </li>
        </ul>
      </nav>
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
