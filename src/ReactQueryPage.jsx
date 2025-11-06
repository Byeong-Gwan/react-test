import { useQuery } from '@tanstack/react-query'
import React from 'react'
import axios from 'axios'
import './styles/books.css'

const ReactQueryPage = () => {
    const fetchList = () => axios.get('https://openlibrary.org/subjects/love.json');

    const { data, isLoading, error } = useQuery({
        queryKey:['subjects','love'],
        queryFn: fetchList,
        staleTime: 1000 * 60,
    });
    console.log('ddd', data);

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>에러가 발생했어요: {String(error.message || error)}</div>

  const works = (data?.data?.works ?? []).slice(0, 12)

  const coverUrl = (coverId) =>
    coverId ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg` :
      'https://placehold.co/300x450?text=No+Cover'

  return (
    <section className="books-section">
      <h2 className="books-title">인기 도서</h2>
      <div className="books-grid">
        {works.map((w) => (
          <article key={w.key} className="book-card">
            <div className="book-card__thumb">
              <img src={coverUrl(w.cover_id)} alt={w.title} loading="lazy" />
            </div>
            <div className="book-card__body">
              <h3 className="book-card__title" title={w.title}>{w.title}</h3>
              <div className="book-card__author">
                {(w.authors || []).map(a => a.name).filter(Boolean).join(', ') || '작자 미상'}
              </div>
            </div>
            <div className="book-card__footer">
              <button className="book-card__fav" aria-label="즐겨찾기">♡</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ReactQueryPage
