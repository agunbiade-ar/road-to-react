import React from 'react';
import Post from './Post';
import Button from './Button';
import { FourSquare } from 'react-loading-indicators';
const PostList = ({ data, dismissPost, handleFetchMore, isLoading }) => {
  const content = data.map((item, index) => {
    return <Post key={index} item={item} dismissPost={dismissPost} />;
  });
  return (
    <section className='post-list'>
      <section>{content}</section>
      {isLoading ? (
        <div className='loading'>
          <FourSquare
            color='#32cd32'
            size='large'
            text='Loading...'
            textColor=''
          />
        </div>
      ) : (
        <Button action={handleFetchMore} className='fetch-more'>
          Fetch more
        </Button>
      )}
    </section>
  );
};

export default React.memo(PostList);
