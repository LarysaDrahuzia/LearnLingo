import { useSelector } from 'react-redux';
import { selectFavorites } from '../../redux/teachers/selectors.js';
import TeachersList from '../../components/TeachersList/TeachersList.jsx';
import css from './FavoritesTeachers.module.css';

const FavoritesTeachers = () => {
  const favorites = useSelector(selectFavorites);

  return (
    <section className={css.wrap}>
      {!favorites || favorites.length === 0 ? (
        <p className={css.empty}>You don’t have any favorite teachers yet.</p>
      ) : (
        <TeachersList teachers={favorites} />
      )}
    </section>
  );
};

export default FavoritesTeachers;
