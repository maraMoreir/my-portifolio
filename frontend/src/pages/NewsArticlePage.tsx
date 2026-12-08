import React from 'react';
import { useParams } from 'react-router-dom';
import { NewsArticle } from '../features/news/NewsArticle';

/** Route "/novidades/:id": the full article of one news item. */
export const NewsArticlePage: React.FC = () => {
  const { id } = useParams();
  return <NewsArticle id={id} />;
};
