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
                <div className={css.avatarReviewer}>
                  <Avatar
                    name={reviewer_name}
                    src={reviewer_avatar_url}
                    size={44}
                    className={css.avatar}
                  />

                  <div className={css.reviewBody}>
                    <span className={css.name}>{reviewer_name}</span>

                    <div className={css.rating}>
                      <Star />
                      <span className={css.ratingValue}>
                        {reviewer_rating}.0
                      </span>
                    </div>
                  </div>
                </div>
                <p className={css.comment}>{comment}</p>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
};

export default DetailsTeacher;
