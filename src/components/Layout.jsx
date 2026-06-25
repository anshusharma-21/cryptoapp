import { Outlet, NavLink } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="nav-dot">●</span> CryptoDash
        </div>
        <NavLink 
          to="/" 
          className="nav-link"
          style={({ isActive }) => ({
            color: isActive ? '#38bdf8' : '#94a3b8',
            backgroundColor: isActive ? 'rgba(56, 189, 248, 0.1)' : 'transparent'
          })}
        >
          Dashboard
        </NavLink>
      </nav>
      
      <main>
        <Outlet />
      </main>
    </div>
  );
}
