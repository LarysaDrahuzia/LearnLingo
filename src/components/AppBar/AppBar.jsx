import UserMenu from '../UserMenu/UserMenu';
import AuthNav from '../AuthNav/AuthNav';
import { selectIsLoggedIn } from '../../redux/auth/selectors';
import { useSelector } from 'react-redux';
import clsx from 'clsx';
import css from './AppBar.module.css';

const AppBar = ({ className = '' }) => {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <nav className={clsx(css.appBar, className)} aria-label="User actions">
      {isLoggedIn ? <UserMenu /> : <AuthNav />}
    </nav>
  );
};

export default AppBar;
