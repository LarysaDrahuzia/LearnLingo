import TeacherCard from '../TeacherCard/TeacherCard.jsx';
import css from './TeachersList.module.css';

const TeachersList = ({ teachers = [] }) => {
  console.log('TeachersList length:', teachers.length);
  return (
    <div className={css.carsWrap}>
      <ul className={css.list}>
        {teachers.map(teacher => (
          <li key={teacher._id}>
            <TeacherCard {...teacher} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TeachersList;
