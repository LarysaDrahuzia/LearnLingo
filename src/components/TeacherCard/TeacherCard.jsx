import { useDispatch, useSelector } from 'react-redux';
import { useState } from 'react';
import { Heart, Star, Book } from '../Icons/Icons.jsx';
import { selectFavorites } from '../../redux/teachers/selectors.js';
import { selectIsLoggedIn } from '../../redux/auth/selectors.js';
import DetailsTeacher from '../DetailsTeacher/DetailsTeacher.jsx';
import toast from 'react-hot-toast';
import css from './TeacherCard.module.css';
import {
  addToFavorites,
  removeFromFavorites,
} from '../../redux/teachers/slice.js';
import Button from '../Button/Button.jsx';
import ModalWindow from '../ModalWindow/ModalWindow.jsx';
import BookingForm from '../BookingForm/BookingForm.jsx';

const TeacherCard = props => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();

  const favorites = useSelector(selectFavorites);
  const isLoggedIn = useSelector(selectIsLoggedIn);

  const teacher = props.teacher ?? props;
  if (!teacher) return null;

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
    experience = '',
  } = teacher;

  const isFavorite = favorites?.some(t => t._id === _id);

  const handleToggleFavorite = e => {
    e?.stopPropagation?.();
    if (!teacher?._id) return;

    if (!isLoggedIn) {
      toast.error('This feature is only available to authorized users.');
      return;
    }

    if (isFavorite) {
      dispatch(removeFromFavorites(_id));
      toast.success('Removed from favorites!');
    } else {
      dispatch(addToFavorites(teacher));
      toast.success('Added to favorites!');
    }
  };

  // ===== форма бронювання/зв’язку

  const openForm = () => {
    if (props.onOpenForm) props.onOpenForm(teacher);
    else setIsFormOpen(true);
  };
  const closeForm = () => setIsFormOpen(false);

  // ===== розкриття деталей (як ми робили раніше)

  const detailsId = `teacher-details-${_id}`;
  const toggleOpen = () => setIsOpen(v => !v);

  return (
    <div className={css.card}>
      <h2 className="visually-hidden">Teacher information</h2>
      <div className={css.thumb}>
        <div className={css.photo}>
          <img
            src={avatar_url}
            alt={`${name} ${surname}`}
            className={css.image}
            loading="lazy"
          />
          <span className={css.statusDot} aria-hidden="true" />
        </div>
      </div>
      <div className={css.right}>
        <div className={css.info}>
          <h3 className={css.subtitle}> Languages</h3>
          <ul className={css.headList}>
            <li className={css.headItem}>
              <Book />
              <p>Lessons online</p>
              <span className={css.headItemPart}>|</span>
            </li>
            <li className={css.headItem}>
              Lessons done: {lessons_done}{' '}
              <span className={css.headItemPart}>|</span>
            </li>
            <li className={css.headItem}>
              <Star />
              <p>
                Rating: {rating} ({reviews.length})
              </p>
              <span className={css.headItemPart}>|</span>
            </li>
            <li className={css.headItem}>
              Price / 1 hour:{' '}
              <span className={css.price}>{price_per_hour}$</span>
            </li>
          </ul>
          <Button
            type="button"
            variant="icon"
            className={css.favoriteBtn}
            onClick={handleToggleFavorite}
            aria-label={
              isFavorite ? 'Remove from favorites' : 'Add to favorites'
            }
            aria-pressed={isFavorite}
          >
            <Heart
              filled={isFavorite}
              color={isFavorite ? '#F4C550' : '#121417'}
            />
          </Button>
        </div>

        <div className={css.titleRow}>
          <h2 className={css.title}>{`${name} ${surname}`}</h2>
        </div>

        <ul className={css.infoList}>
          <li className={css.item}>
            <span className={css.segment}>Speaks: </span>
            <span className={css.partLanguages}>
              {Array.isArray(languages) ? languages.join(', ') : languages}
            </span>
          </li>
          <li className={css.item}>
            <span className={css.segment}>Lesson Info: </span>
            <span className={css.part}>{lesson_info}</span>
          </li>
          <li className={css.item}>
            <span className={css.segment}>Conditions: </span>
            <span className={css.part}>
              {Array.isArray(conditions) ? conditions.join('. ') : conditions}
            </span>
          </li>
        </ul>

        {/* Read more toggle */}
        <button
          type="button"
          onClick={toggleOpen}
          className={css.readMoreBtn}
          aria-expanded={isOpen}
          aria-controls={detailsId}
        >
          {isOpen ? '' : 'Read more'}
        </button>

        {isOpen && (
          <div id={detailsId} className={css.details}>
            <DetailsTeacher experience={experience} reviews={reviews} />
          </div>
        )}

        {/* Рівні */}

        <ul className={css.listLevels}>
          {levels.map(level => (
            <li key={level} className={css.levelBadge}>
              #{level}
            </li>
          ))}
        </ul>
        {isOpen && (
          <div className={css.footer}>
            <Button type="button" className={css.bookBtn} onClick={openForm}>
              Book trial lesson
            </Button>
          </div>
        )}
        {/* Фолбек-модалка, якщо onOpenForm не передали */}
        {isFormOpen && !props.onOpenForm && (
          <ModalWindow onClose={closeForm}>
            <div className={css.formStub}>
              <BookingForm
                avatar_url={avatar_url}
                name={name}
                surname={surname}
                teacherId={_id}
                onClose={closeForm}
              />
            </div>
          </ModalWindow>
        )}
      </div>
    </div>
  );
};

export default TeacherCard;
