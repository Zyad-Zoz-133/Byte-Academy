import './layout.css';
import { Link } from 'react-router';
function Nav() {
      return (
            <nav className="navigation">
                  <Link to="/courses">Courses</Link>
            </nav>
      );
}

export default Nav;
