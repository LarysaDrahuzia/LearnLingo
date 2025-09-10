import { Star } from '../Icons/Icons.jsx';
import Avatar from '../Avatar/Avatar.jsx';
import css from './DetailsTeacher.module.css';

const MAX_STARS = 5;

const DetailsTeacher = ({ experience = '', reviews = [] }) => {
  return (
    <>
      <h2 className="visually-hidden">Experience and reviews</h2>

      <p className={css.experience}>{experience}</p>
      {!reviews.length ? (
        <p className={css.noReviews}>No reviews yet</p>
      ) : (
        <ul className={css.listReview}>
          {reviews.map((r, idx) => {
            const {
              reviewer_name,
              reviewer_rating = 0,
              comment = '',
              reviewer_avatar_url,
            } = r;

            return (
              <li key={`${reviewer_name}-${idx}`} className={css.reviewItem}>
                <Avatar
                  name={reviewer_name}
                  src={reviewer_avatar_url}
                  size={44}
                  className={css.avatar}
                />

                <div className={css.reviewBody}>
                  <div className={css.header}>
                    <span className={css.name}>{reviewer_name}</span>

                    <div
                      className={css.rating}
                      aria-label={`Rating ${reviewer_rating} of ${MAX_STARS}`}
                    >
                      {Array.from({ length: MAX_STARS }).map((_, i) => (
                        <Star
                          key={i}
                          className={
                            i < Math.round(reviewer_rating)
                              ? css.starFilled
                              : css.star
                          }
                        />
                      ))}
                      <span className={css.ratingValue}>{reviewer_rating}</span>
                    </div>
                  </div>

                  <p className={css.comment}>{comment}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
};

export default DetailsTeacher;
