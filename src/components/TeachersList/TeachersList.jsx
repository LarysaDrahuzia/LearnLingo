import TeacherCard from '../TeacherCard/TeacherCard.jsx';
import css from './TeachersList.module.css';

const TeachersList = ({ teachers = [] }) => {
  return (
    <div className={css.teachersWrap}>
      <ul className={css.list}>
        {teachers.map(teacher => (
          <li key={teacher._id || teacher.id}>
            <TeacherCard teacher={teacher} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TeachersList;
