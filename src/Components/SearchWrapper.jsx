import React from 'react';
import Search from './Search'; // Assuming Search is a separate component

const SearchWrapper = ({ onSearchChange, searchTerm, onSubmit, inputRef }) => {
  return (
    <div>
      <Search
        searchTerm={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        onSubmit={onSubmit}
        name='search'
        inputRef={inputRef}
      />
    </div>
  );
};

export default SearchWrapper;
