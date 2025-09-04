import React, { useState } from 'react'
import pages from '../data/pages'

export default function Book() {
  const [pageIndex, setPageIndex] = useState(0)

  const nextPage = () => {
    if (pageIndex < pages.length - 1) setPageIndex(pageIndex + 1)
  }

  const prevPage = () => {
    if (pageIndex > 0) setPageIndex(pageIndex - 1)
  }

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-all duration-700 ${pages[pageIndex].theme}`}>
      <div className="w-[600px] h-[400px] shadow-xl bg-white p-6 rounded-lg relative overflow-hidden">
        <h2 className="text-2xl font-bold mb-4">{pages[pageIndex].title}</h2>
        <p className="text-lg">{pages[pageIndex].text}</p>
        <div className="absolute bottom-4 left-4">
          {pageIndex > 0 && (
            <button onClick={prevPage} className="px-4 py-2 bg-pink-300 rounded shadow">◀ Prev</button>
          )}
        </div>
        <div className="absolute bottom-4 right-4">
          {pageIndex < pages.length - 1 && (
            <button onClick={nextPage} className="px-4 py-2 bg-pink-300 rounded shadow">Next ▶</button>
          )}
        </div>
      </div>
    </div>
  )
}
