import { NavLink } from 'react-router-dom';
import Logo from '../Logo/Logo.jsx';
import AppBar from '../AppBar/AppBar.jsx';
import css from './Header.module.css';

const Header = () => {
  const addActive = ({ isActive }) => (isActive ? css.active : css.link);
  return (
    <header className={css.header}>
      <div className={css.container}>
        <Logo />
        <nav className={css.nav}>
          <ul className={css.menu}>
            <li>
              <NavLink to="/" end className={addActive}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/teachers" end className={addActive}>
                Teachers
              </NavLink>
            </li>
          </ul>
        </nav>
        <AppBar className={css.appBar} />
      </div>
    </header>
  );
};

export default Header;
