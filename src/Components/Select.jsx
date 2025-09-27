import React from 'react';

const Select = ({ options, value, onOptionChange }) => {
  return (
    <div>
      <select name='sort' id='sort' value={value} onChange={onOptionChange}>
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;
