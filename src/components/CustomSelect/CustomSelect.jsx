import Select from 'react-select';
import { customStyles } from './selectConfig.jsx';

const CustomSelect = ({
  options,
  value,
  onChange,
  placeholder,
  isClearable = true,
  isSearchable = false,
  isMulti = false,
  classNamePrefix = 'custom-select',
  getOptionValue = o => String(o.value),
  getOptionLabel = o => String(o.label),
  // зручно: при multi не закривати меню
  closeMenuOnSelect = !isMulti,
  ...rest
}) => (
  <Select
    options={options}
    value={value ?? null}
    onChange={onChange}
    placeholder={placeholder}
    classNamePrefix={classNamePrefix}
    styles={customStyles}
    isClearable={isClearable}
    isSearchable={isSearchable}
    isMulti={isMulti}
    getOptionValue={getOptionValue}
    getOptionLabel={getOptionLabel}
    closeMenuOnSelect={closeMenuOnSelect}
    {...rest}
  />
);

export default CustomSelect;
