import TeachersList from '../../components/TeachersList/TeachersList.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import Loader from '../../components/Loader/Loader.jsx';
import Error from '../../components/Error/Error.jsx';
import Button from '../../components/Button/Button.jsx';
import { fetchTeachers } from '../../redux/teachers/operations.js';
import {
  selectIsLoading,
  selectError,
  selectPage,
  selectTeachers,
  selectHasMore,
} from '../../redux/teachers/selectors.js';
import css from './Teachers.module.css';
import TeachersFilters from '../../components/TeachersFilters/TeachersFilters.jsx';
import {
  selectFilterLanguages,
  selectFilterLevels,
  selectFilterPricePerHour,
} from '../../redux/filters/selectors.js';
import { resetTeachers } from '../../redux/teachers/slice.js';
import { resetFilters } from '../../redux/filters/slice.js';

const Teachers = () => {
  const dispatch = useDispatch();

  const isLoading = useSelector(selectIsLoading);
  const isError = useSelector(selectError);
  const page = useSelector(selectPage);
  const teachers = useSelector(selectTeachers);
  const hasMore = useSelector(selectHasMore);

  // поточні фільтри зі стейту, щоб "Load More" враховував їх
  const languages = useSelector(selectFilterLanguages);
  const levels = useSelector(selectFilterLevels);
  const pricePerHour = useSelector(selectFilterPricePerHour);

  useEffect(() => {
    dispatch(resetTeachers()); // обов'язково скинути items/page/hasMore
    dispatch(fetchTeachers({ page: 1, languages, levels, pricePerHour }));
  }, [dispatch, languages, levels, pricePerHour]);

  // застосування фільтрів: скидаємо список і вантажимо з page=1
  const handleFilter = filters => {
    dispatch(resetTeachers());
    dispatch(fetchTeachers({ page: 1, ...filters }));
  };

  // скидання фільтрів у всьому додатку
  const handleReset = () => {
    dispatch(resetFilters());
    dispatch(resetTeachers());
    dispatch(fetchTeachers({ page: 1 })); // без фільтрів
  };

  const handleLoadMore = () => {
    if (isLoading || !hasMore) return;
    dispatch(
      fetchTeachers({ page: page + 1, languages, levels, pricePerHour })
    );
  };

  // console.log(
  //   'DBG teachers type:',
  //   Array.isArray(teachers) ? 'array' : typeof teachers
  // );
  // console.log('DBG sample:', Array.isArray(teachers) ? teachers[0] : teachers);

  return (
    <>
      <div className={css.teachers}>
        <TeachersFilters onFilter={handleFilter} onResetFilters={handleReset} />
        {!!teachers?.length && <TeachersList teachers={teachers} />}
        {isLoading && <Loader />}
        {isError && <Error>Something went wrong. Please try again.</Error>}
        {!isLoading && !isError && teachers?.length === 0 && (
          <p className={css.empty}>No teachers found. Try adjusting filters.</p>
        )}

        {hasMore && (
          <Button
            className={css.button}
            type="button"
            onClick={handleLoadMore}
            disabled={isLoading}
          >
            {isLoading ? 'Loading…' : 'Load More'}
          </Button>
        )}
      </div>
    </>
  );
};

export default Teachers;
