import React, { useState } from 'react';
import Button from './Button';
import { DEFAULT_QUERY } from '../constants';
const Search = ({
  // searchTerm,
  // onChange,
  name,
  onSubmit,
  inputRef,
  children,
}) => {
  const [searchTerm, setSearchTerm] = useState(DEFAULT_QUERY);

  const onSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };
  return (
    <section>
      <form
        className='search-form'
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        {/* <label htmlFor='search'>{children}</label> */}
        <input
          type='text'
          name={name}
          value={searchTerm}
          onChange={onSearchChange}
          ref={inputRef}
          // placeholder={children}
        />
        <Button className='search-btn' action={() => onSubmit(searchTerm)}>
          {children}
        </Button>
      </form>
    </section>
  );
};

export default Search;
