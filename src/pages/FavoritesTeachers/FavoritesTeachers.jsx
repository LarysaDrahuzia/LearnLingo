import { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectFavorites,
  selectIsLoggedIn,
  selectIsRefreshing,
} from '../../redux/auth/selectors.js';
import {
  selectTeachers,
  selectIsLoading,
} from '../../redux/teachers/selectors.js';
import TeachersList from '../../components/TeachersList/TeachersList.jsx';
import { fetchFavoriteTeachers } from '../../redux/teachers/operations.js';
import Loader from '../../components/Loader/Loader.jsx';
import css from './FavoritesTeachers.module.css';
import { Navigate } from 'react-router-dom';

const FavoritesTeachers = () => {
  const dispatch = useDispatch();

  const favorites = useSelector(selectFavorites);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const isRefreshing = useSelector(selectIsRefreshing);
  const allTeachers = useSelector(selectTeachers);
  const isLoading = useSelector(selectIsLoading);

  const favKey = useMemo(() => favorites.slice().sort().join('|'), [favorites]);

  useEffect(() => {
    if (favKey) {
      dispatch(fetchFavoriteTeachers());
    }
  }, [dispatch, favKey]); // join → щоб ефект спрацьовував лише коли склад списку змінюється

  const favSet = useMemo(() => new Set(favorites.map(String)), [favorites]);
  const favTeachers = useMemo(
    () => allTeachers.filter(t => favSet.has(String(t._id))),
    [allTeachers, favSet]
  );

  if (isRefreshing) return <Loader />;
  if (!isLoggedIn && !isRefreshing) {
    return <Navigate to="/auth/login" replace />;
  }

  return (
    <section className={css.wrap}>
      {!favorites.length ? (
        <p className={css.empty}>You don’t have any favorite teachers yet.</p>
      ) : isLoading && favTeachers.length === 0 ? (
        <Loader />
      ) : favTeachers.length === 0 ? (
        <p className={css.empty}>
          Your favorite teachers aren’t loaded yet. Try again in a moment.
        </p>
      ) : (
        <TeachersList teachers={favTeachers} />
      )}
    </section>
  );
};

export default FavoritesTeachers;
