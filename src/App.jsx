import { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import PostList from './Components/PostList.jsx';
import Search from './Components/Search.jsx';
import {
  DEFAULT_QUERY,
  PATH_BASE,
  PATH_SEARCH,
  PARAM_SEARCH,
  PAGE_PARAM,
  DEFAULT_PAGE,
  DEFAULT_HPP,
  PARAM_HPP,
  SORT_OPTIONS,
  ORDER_OPTIONS,
  SORTS,
} from './constants';

import Select from './Components/Select.jsx';
function App() {
  const inputRef = useRef(null);

  const [searchKey, setSearchKey] = useState(DEFAULT_QUERY);
  const [result, setResult] = useState([]);
  const [currentPage, setCurrentPage] = useState(DEFAULT_PAGE);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cache, setCache] = useState({}); // stores results per searchKey
  const [sortKey, setSortKey] = useState('none');
  const [sortOrder, setSortOrder] = useState('ASC');

  // const isSearched = (term) => (item) =>
  //   item.title?.toLowerCase().includes(term.toLowerCase());

  const onSortKeyChange = (e) => setSortKey(e.target.value);
  const onSortOrderChange = (e) => setSortOrder(e.target.value);

  const dismissPost = (id) => {
    const updated = result.filter((item) => item.objectID !== id);
    setResult(updated);
    setCache((prev) => ({
      ...prev,
      [searchKey]: {
        results: updated,
        page: currentPage - 1,
      },
    }));
    setCurrentPage((prev) => prev - 1);
  };

  const needsToSearchTopStories = (term) => {
    return !cache[term]; // Only fetch if not cached
  };

  const setSearchTopStories = (newHits, page) => {
    const mergedResults =
      page === 0 ? newHits : [...(cache[searchKey]?.results || []), ...newHits];

    setResult(mergedResults);
    setCache((prev) => ({
      ...prev,
      [searchKey]: {
        results: mergedResults,
        page,
      },
    }));
    setIsLoading(false);
  };

  // console.log(result);
  const fetchSearchTopStories = (term, page) => {
    setIsLoading(true);
    fetch(
      `${PATH_BASE}${PATH_SEARCH}?${PARAM_SEARCH}${term}&${PAGE_PARAM}${page}&${PARAM_HPP}${DEFAULT_HPP}`
    )
      .then((res) => res.json())
      .then((data) => {
        setSearchTopStories(data.hits, data.page);
        setSearchKey(term);
        setCurrentPage(data.page);
      })
      .catch((err) => {
        setError(err);
        setIsLoading(false);
      });
    return result;
  };

  const onSearchSubmit = (searchTerm) => {
    if (needsToSearchTopStories(searchTerm)) {
      fetchSearchTopStories(searchTerm, 0);
    } else {
      setResult(cache[searchTerm].results);
      setCurrentPage(cache[searchTerm].page);
      setSearchKey(searchTerm);
    }
  };

  const fetchMore = () => {
    const nextPage = currentPage + 1;
    fetchSearchTopStories(searchKey, nextPage);
    setCurrentPage(nextPage);
  };

  useEffect(() => {
    inputRef.current.focus();
    fetchSearchTopStories(DEFAULT_QUERY, 0);
  }, []);

  const list = useMemo(() => {
    const sortedList = SORTS[sortKey](result);
    return sortOrder === 'ASC' ? sortedList : [...sortedList].reverse();
  }, [sortKey, sortOrder, result]);

  return (
    <section className='App'>
      {/* this was causing too many re-renders, so refactored it by moving the searchTerm state into the search component */}
      <Search
        // searchTerm={searchTerm}
        // onChange={onSearchChange}
        name='search'
        onSubmit={onSearchSubmit}
        inputRef={inputRef}
      >
        Search
      </Search>

      {error ? (
        <blockquote className='no-data'>
          No data available, possibly due to network issues
        </blockquote>
      ) : (
        <div>
          <div className='sort-section'>
            <Select
              options={SORT_OPTIONS}
              onOptionChange={onSortKeyChange}
              value={sortKey}
            />
            <Select
              options={ORDER_OPTIONS}
              value={sortOrder}
              onOptionChange={onSortOrderChange}
            />
          </div>
          <PostList
            data={list}
            dismissPost={dismissPost}
            handleFetchMore={fetchMore}
            isLoading={isLoading}
          />
        </div>
      )}
    </section>
  );
}

export default App;
