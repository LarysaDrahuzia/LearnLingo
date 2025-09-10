import { useDispatch, useSelector } from 'react-redux';
import { Group, Heart, Star, Book } from '../Icons/Icons.jsx';
import { Link, useLocation } from 'react-router-dom';
import { selectFavorites } from '../../redux/teachers/selectors.js';
import DetailsTeacher from '../DetailsTeacher/DetailsTeacher.jsx';
import toast, { Toaster } from 'react-hot-toast';
import css from './TeacherCard.module.css';
import {
  addToFavorites,
  removeFromFavorites,
} from '../../redux/teachers/slice.js';
import Button from '../Button/Button.jsx';

const TeacherCard = ({ teacher }) => {
  const {
    _id,
    name,
    surname,
    languages = [],
    levels = [],
    rating = 0,
    reviews = [],
    price_per_hour,
    lessons_done = 0,
    avatar_url,
    lesson_info,
    conditions = [],
  } = teacher || {};

  const dispatch = useDispatch();
  const location = useLocation();
  const favorites = useSelector(selectFavorites);

  const isFavorite = favorites?.some(teacher => teacher._id === _id);

  const handleToggleFavorite = () => {
    if (!teacher?._id) return;

    if (!isFavorite) {
      dispatch(addToFavorites(teacher));
      toast.success('Added to favorites!');
    } else {
      dispatch(removeFromFavorites(_id));
      toast.success('Removed from favorites!');
    }
  };

  if (!teacher) return null;

  return (
    <div className={css.card}>
      <Toaster position="top-right" />
      <h2 className="visually-hidden">Teacher information</h2>
      <div className={css.thumb}>
        <img
          src={avatar_url}
          alt={`${name} ${surname}`}
          className={css.image}
          loading="lazy"
        />
        <Group className={css.groupIcon} />
      </div>
      <div className={css.info}>
        <h3 className={css.subtitle}> Languages</h3>
        <ul className={css.headList}>
          <li className={css.headItem}>
            <Book />
            <p>Lessons online |</p>
          </li>
          <li className={css.headItem}>Lessons done: {lessons_done}</li>
          <li>
            <Star />
            <p>
              Rating: {rating} ({reviews.length})
            </p>
          </li>
          <li className={css.headItem}>Price / 1 hour: {price_per_hour}</li>
        </ul>
        <Button
          type="button"
          variant="icon"
          className={css.favoriteBtn}
          onClick={handleToggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={isFavorite}
        >
          <Heart
            filled={isFavorite}
            color={isFavorite ? '#F4C550' : '#121417'}
          />
        </Button>
      </div>

      <div className={css.titleRow}>
        <h2 className={css.title}>
          {name} {surname}
        </h2>
      </div>

      <ul className={css.infoList}>
        <li>
          Speaks: {Array.isArray(languages) ? languages.join(', ') : languages}
        </li>
        <li>Lesson Info: {lesson_info}</li>
        <li>
          Conditions:{' '}
          {Array.isArray(conditions) ? conditions.join('. ') : conditions}
        </li>
      </ul>

      <Link
        to={`/teachers/${_id}`}
        state={{ from: location }}
        className={css.readMore}
      >
        Read more
      </Link>
      <DetailsTeacher />
      <ul className={css.listLevels}>
        {levels.map(level => (
          <li key={level} className={css.levelBadge}>
            {level}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TeacherCard;
