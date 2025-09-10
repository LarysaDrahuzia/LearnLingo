import css from './Logo.module.css';
import { Link } from 'react-router-dom';
import { Ukraine } from '../Icons/Icons.jsx';

export default function Logo() {
  return (
    <div className={css.container}>
      <Ukraine />
      <Link to={'/teachers'} className={css.logo}>
        <span className={css.text}>LearnLingo</span>
      </Link>
    </div>
  );
}
