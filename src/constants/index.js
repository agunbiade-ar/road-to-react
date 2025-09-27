import { sortBy } from 'lodash';

export const DEFAULT_QUERY = 'react';
export const PATH_BASE = 'https://hn.algolia.com/api/v1';
export const PATH_SEARCH = '/search';
export const PARAM_SEARCH = 'query=';
export const PAGE_PARAM = 'page=';
export const DEFAULT_PAGE = 0;
export const DEFAULT_HPP = 100;
export const PARAM_HPP = 'hitsPerPage=';

export const SORT_OPTIONS = [
  { name: 'None', value: 'none' },
  { name: 'Title', value: 'title' },
  { name: 'Author', value: 'author' },
  { name: 'Comments', value: 'comments' },
  { name: 'Points', value: 'points' },
];

export const SORTS = {
  none: (list) => list,
  title: (list) => sortBy(list, 'title'),
  author: (list) => sortBy(list, 'author'),
  comments: (list) => sortBy(list, 'num_comments'),
  points: (list) => sortBy(list, 'points'),
};

export const ORDER_OPTIONS = [
  { name: 'Ascending', value: 'ASC' },
  { name: 'Descending', value: 'DESC' },
];
