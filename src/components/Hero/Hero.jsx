import { useNavigate } from 'react-router-dom';
import Button from '../Button/Button.jsx';
import css from './Hero.module.css';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <>
      <section className={`container ${css.hero}`}>
        <div className={css.wrapper}>
          <div className={css.content}>
            <h1 className={css.titleHero}>
              Unlock your potential with the best
              <span className={css.part}>language</span> tutors
            </h1>
            <p className={css.textHero}>
              Embark on an Exciting Language Journey with Expert Language
              Tutors: Elevate your language proficiency to new heights by
              connecting with highly qualified and experienced tutors.
            </p>

            <Button
              className={css.button}
              type="button"
              onClick={() => navigate('/teachers')}
            >
              Get started
            </Button>
          </div>
          <div className={css.image}>
            <img src="/block.jpg" alt="Сheerful girl" />
          </div>
        </div>
        <div className={css.benefits}>
          <svg
            className={css.dash}
            viewBox="0 0 100 116" // 116 — висота з макету
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect
              x="1"
              y="1"
              width="98.5"
              height="114.5"
              ry="30"
              fill="none"
              stroke="#f4c550"
              strokeWidth="1.5" // товщина як у макеті
              // strokeLinecap="butt" // гарні, закруглені кінці штрихів
              // strokeLinejoin="round"
              pathLength="100" // нормалізуємо периметр до 100
              strokeDasharray="4 4" // довжина штриха / прогалини — піджени під макет
              vectorEffect="non-scaling-stroke"
              shapeRendering="crispEdges" // менше згладжування на прямих
              strokeDashoffset="2"
            />
          </svg>
          <ul className={css.list}>
            <li className={css.item}>
              <p className={css.numb}>32,000 +</p>
              <p className={css.text}>Experienced tutors</p>
            </li>
            <li className={css.item}>
              <p className={css.numb}>300,000 +</p>
              <p className={css.text}>5-star tutor reviews</p>
            </li>
            <li className={css.item}>
              <p className={css.numb}>120 +</p>
              <p className={css.text}>Subjects taught</p>
            </li>
            <li className={css.item}>
              <p className={css.numb}>200 +</p>
              <p className={css.text}>Tutor nationalities</p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};

export default Hero;
