import { useDispatch, useSelector } from 'react-redux';
import ISO6391 from 'iso-639-1';
import Select from 'react-select';
import { setFilters } from '../../redux/filters/slice.js';
import {
  selectFilterLanguages,
  selectFilterPricePerHour,
  selectFilterLevels,
} from '../../redux/filters/selectors.js';

import { customStyles } from '../CustomSelect/selectConfig.js';
import css from './TeachersFilters.module.css';

const LEVEL_OPTS = [
  { value: 'A1', label: 'A1 Beginner' },
  { value: 'A2', label: 'A2 Elementary' },
  { value: 'B1', label: 'B1 Intermediate' },
  { value: 'B2', label: 'B2 Upper-Intermediate' },
  { value: 'C1', label: 'C1 Advanced' },
  { value: 'C2', label: 'C2 Proficient' },
];
const DEFAULT_PRICES = Array.from({ length: 10 }, (_, i) => 10 + i * 10);

const TeachersFilters = ({
  onFilter,
  // onResetFilters,

  levelOptions = LEVEL_OPTS,
  priceOptions = DEFAULT_PRICES,
}) => {
  const dispatch = useDispatch();

  const languageOptions = ISO6391.getAllNames();

  //значення (з Redux)
  const languages = useSelector(selectFilterLanguages) || [];
  const level = useSelector(selectFilterLevels) || '';
  const pricePerHour = useSelector(selectFilterPricePerHour) ?? '';

  // опції для react-select
  const langOpts = languageOptions
    .map(name => ({ label: name, value: name }))
    .sort((a, b) => a.label.localeCompare(b.label));
  const levelOpts =
    Array.isArray(levelOptions) && typeof levelOptions[0] === 'object'
      ? levelOptions
      : levelOptions.map(v => ({ label: v, value: v }));
  const priceOpts = priceOptions.map(v => ({ label: `${v}`, value: v }));

  // 🔹 об’єкти value для react-select
  const langValue = langOpts.filter(o => languages.includes(o.value)); // multi
  const levelValue = level
    ? levelOpts.find(
        o =>
          String(o.value).trim().toUpperCase() ===
          String(level).trim().toUpperCase()
      ) ?? null
    : null;
  const priceValue =
    pricePerHour !== ''
      ? { label: `${pricePerHour} $`, value: pricePerHour }
      : null;

  const handleSubmit = e => {
    e.preventDefault();
    onFilter?.({
      page: 1,
      languages, // масив
      levels: level || undefined, // рядок
      pricePerHour: pricePerHour ? Number(pricePerHour) : undefined, // число
    });
  };

  return (
    <div className={css.wrapForm}>
      <form className={css.filtersForm} onSubmit={handleSubmit}>
        {/* Lahguages */}
        <div className={`${css.field} ${css.lang}`}>
          <label className={css.labelLanguage}>Languages</label>
          <Select
            placeholder="Choose a language"
            options={langOpts}
            value={langValue}
            onChange={opts =>
              dispatch(
                setFilters({ languages: (opts || []).map(o => o.value) })
              )
            }
            styles={customStyles}
            classNamePrefix="custom-select"
            isMulti
            isClearable
            isSearchable={false}
          />
        </div>

        {/* Level of knowledge */}
        <div className={`${css.field} ${css.level}`}>
          <label className={css.labelLevel}>Level of knowledge</label>
          <Select
            options={levelOpts}
            value={levelValue} // <-- ОБ’ЄКТ опції, не рядок!
            onChange={opt => dispatch(setFilters({ levels: opt?.value || '' }))}
            placeholder="Choose a level"
            isSearchable
            getOptionValue={o => String(o.value)}
            getOptionLabel={o => String(o.label)}
            styles={customStyles}
            classNamePrefix="custom-select"
            isClearable
          />
        </div>

        {/* Price */}
        <div className={`${css.field} ${css.price}`}>
          <label className={css.labelPrice}>Price</label>
          <Select
            placeholder="Choose a price"
            options={priceOpts}
            value={priceValue}
            onChange={opt =>
              dispatch(setFilters({ pricePerHour: opt?.value ?? '' }))
            }
            styles={customStyles}
            classNamePrefix="custom-select"
            isClearable
            isSearchable
          />
        </div>
      </form>
    </div>
  );
};

export default TeachersFilters;
