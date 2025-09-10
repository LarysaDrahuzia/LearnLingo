import TeachersList from '../../components/TeachersList/TeachersList.jsx';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import Loader from '../../components/Loader/Loader.jsx';
import Error from '../../components/Error/Error.jsx';
import { fetchTeachers } from '../../redux/teachers/operations.js';
import {
  selectIsLoading,
  selectError,
  selectPage,
  selectTeachers,
} from '../../redux/teachers/selectors.js';

const Teachers = () => {
  const dispatch = useDispatch();

  const isLoading = useSelector(selectIsLoading);
  const isError = useSelector(selectError);
  const page = useSelector(selectPage);
  const teachers = useSelector(selectTeachers);

  useEffect(() => {
    const fetch = async () => {
      try {
        await dispatch(fetchTeachers({ page })).unwrap();
      } catch (error) {
        console.error('Error is:', error.message);
      }
    };

    fetch();
  }, [dispatch, page]);

  return (
    <>
      <TeachersList teachers={teachers} />
      {isLoading && <Loader />}
      {isError && <Error>Something went wrong. Please try again.</Error>}
    </>
  );
};

export default Teachers;
