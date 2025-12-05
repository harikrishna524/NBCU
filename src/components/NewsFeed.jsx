import React, { useEffect, useState } from 'react';
import axios from 'axios';

const NewsFeed = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(res => setNews(res.data.slice(0, 6)))
      .catch(() => setNews([]));
  }, []);

  return (
    <div className="container mt-4">
      <h3>NBCU News Feed</h3>
      <div className="list-group">
        {news.map(item => (
          <div key={item.id} className="list-group-item">
            <strong>{item.title}</strong>
            <p className="mb-0">{item.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsFeed;
