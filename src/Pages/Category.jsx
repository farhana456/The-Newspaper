import React from 'react'
import { useParams } from 'react-router-dom';
import { useLoaderData } from 'react-router-dom';
import { useEffect } from 'react';
import { useState } from 'react';
import NewsCard from '../components/NewsCard';


function Category() {
  const { id } = useParams();
  const category = useLoaderData();

  const [news, setNews] = useState([]);

  useEffect(() => {
    if(id ==0){
       setNews(category);
       return;
     }else if (id == 1) {
      const filteredNews = category.filter((news) => news.others.is_today_pick == true);
      setNews(filteredNews);
     }else{
       const filteredNews = category.filter((news) => news.category_id === parseInt(id));
      setNews(filteredNews);
     }
    }, [category, id]);
  
  return (
    <>
    <div>
      <h1 className="font-bold text-2xl mb-4">Total <span className="text-secondary">{news.length}</span> news found</h1>
    </div>
    <div className="grid grid-cols-1 gap-4">
      {news.map((news) => <NewsCard key={news.id} news={news} />)}
    </div>
    </>
  )
}

export default Category
