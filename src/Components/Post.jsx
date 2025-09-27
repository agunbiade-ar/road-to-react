import React from 'react';
import Button from './Button';
const Post = ({ item, dismissPost }) => {
  return (
    <article key={item.objectID}>
      <h3>
        <a href={item.url}>{item.title}</a>
      </h3>
      <span>&nbsp;by: {item.author}</span>
      <br />
      <span>&nbsp;No. of Comments: {item.num_comments}</span>
      <br />
      <span>&nbsp;Points: {item.points}</span>
      <Button className='' action={() => dismissPost(item.objectID)}>
        Dismiss
      </Button>
    </article>
  );
};

export default Post;
