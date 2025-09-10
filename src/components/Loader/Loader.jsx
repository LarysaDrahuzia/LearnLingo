import { ClockLoader } from 'react-spinners';
import css from './Loader.module.css';

const Loader = () => {
  return (
    <div className={css.loader}>
      <ClockLoader color="#F4C550" size={80} />
    </div>
  );
};

export default Loader;
