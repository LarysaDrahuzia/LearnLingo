export const customStyles = {
  control: base => ({
    ...base,
    minHeight: 48,
    height: 48,
    backgroundColor: '#fff',
    border: 'none',
    boxShadow: 'none',
    borderRadius: 14,
    padding: '0 12px',
    cursor: 'pointer',
    '&:hover': { backgroundColor: '#fff' },
  }),

  valueContainer: base => ({
    ...base,
    position: 'relative', // ← лишаємо обов'язково
    padding: 0,
    height: '100%',
    display: 'flex',
    alignItems: 'center',
  }),

  // робимо SingleValue "звичайним", щоб не зламалось позиціонування
  singleValue: base => ({
    ...base,
    position: 'static', // ← ключовий рядок
    transform: 'none', // ← і цей
    top: 'auto',
    marginLeft: 0,
    marginRight: 0,
    color: '#121417',
    fontSize: 18,
    fontWeight: 500,
    lineHeight: '20px',
    maxWidth: '100%',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    opacity: 1,
  }),

  placeholder: base => ({
    ...base,
    color: 'rgba(18, 20, 23, 0.45)',
    fontSize: 14,
    fontWeight: 500,
    lineHeight: '20px',
  }),

  indicatorSeparator: () => ({ display: 'none' }),

  dropdownIndicator: (base, { selectProps }) => ({
    ...base,
    padding: 8,
    transition: 'transform 0.2s ease',
    transform: selectProps.menuIsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
  }),

  menu: base => ({
    ...base,
    marginTop: 4,
    borderRadius: 12,
    boxShadow: '0 4px 36px rgba(0,0,0,0.02)',
    backgroundColor: '#fff',
    // border: '1px solid #f7f7f7',
    zIndex: 10,
  }),

  menuList: base => ({
    ...base,
    maxHeight: 272,
    padding: 0,
  }),

  option: (base, { isSelected, isFocused }) => ({
    ...base,
    backgroundColor: isFocused ? '#f7f7f7' : '#fff',
    color: '#121417',
    opacity: 0.2,
    fontWeight: isSelected ? 600 : 400,
    padding: '14px 18px',
    cursor: 'pointer',
  }),

  noOptionsMessage: base => ({
    ...base,
    color: '#8d929a',
    padding: '14px 16px',
  }),

  // чіп (контейнер вибраної мови)
  multiValue: base => ({
    ...base,
    backgroundColor: '#fff', // як у option
    border: 'none',

    padding: '0',
    margin: '2px 4px 2px 0',
  }),

  // текст усередині чіпа
  multiValueLabel: base => ({
    ...base,
    color: '#121417',
    fontSize: 18, // або 16 — як у option
    fontWeight: 500,
    padding: 0,
    lineHeight: '20px',
  }),

  // хрестик у чіпі
  multiValueRemove: () => ({
    display: 'none',
  }),

  // (за бажанням) іконка очищення праворуч від інпуту
  clearIndicator: base => ({
    ...base,
    padding: 8,
    color: '#8a8a89',
    ':hover': { color: '#121417' },
  }),
};
