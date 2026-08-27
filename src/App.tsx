import { NavLink, Outlet } from "react-router-dom";

export default function App() {
  return (
    <div className="app">
      <header className="top">
        <NavLink to="/" className="brand" end>
          <strong>Ride Today</strong>
          <em>Which trail, with the light you still have</em>
        </NavLink>
        <nav className="nav">
          <NavLink to="/" end>
            Tonight
          </NavLink>
          <NavLink to="/trails">Trail list</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <Outlet />
      <footer className="foot">
        Ride Today · North Shore to Squamish · weather via Open-Meteo · map © OpenStreetMap
      </footer>
    </div>
  );
}
