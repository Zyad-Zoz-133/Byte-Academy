import './layout.css';
import { NavLink } from 'react-router';
function Nav() {
      return (
            <nav className="navigation">
                  <ul>
                        <NavLink to="/">Home</NavLink>
                        <NavLink to="/courses">Courses</NavLink>
                        <NavLink to="/about">About</NavLink>
                        <NavLink to="/contact">Contact</NavLink>
                  </ul>
            </nav>
      );
}

export default Nav;
