import { NavLink } from 'react-router-dom';
import { Logout } from '../Icons/Icons.jsx';
import css from './AuthNav.module.css';

const AuthNav = () => {
  return (
    <div className={css.authNav}>
      <nav>
        <ul className={css.navLinkList}>
          <li className={css.navItem}>
            <Logout className={css.logout} />
            <NavLink to="/auth/login" className={css.link}>
              Log in
            </NavLink>
          </li>
          <li>
            <NavLink to="/auth/register" className={css.registerButton}>
              Registration
            </NavLink>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default AuthNav;
