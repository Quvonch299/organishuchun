import React from 'react'

export default function Card({ Year, Type, Poster, Title }) {

  return (
    <article
      className={
        `max-w-sm bg-white rounded overflow-hidden shadow-sm transition-transform duration-150}`
      }
    >
      <div className="w-full aspect-3/2 bg-linear-to-b from-gray-100 to-white">
        <img
          className="w-full h-full object-contain block"
          src={Poster}
          alt={Title}
          onError={(e) => {
            e.target.src =
              "https://a.d-cd.net/H7mU1WESKTasZ1c35fR7m7ZZlR0-960.jpg";
          }}
        />
      </div>
      <div className="p-4 ">
        <h3 className="text-gray-900 text-lg font-medium m-0 line-clamp-1">{Title}</h3>
        <div className="flex justify-between">
          <p className='text-sm italic font-medium'>Year: {Year}</p>
          <p className='text-sm italic font-bold'>#{Type}</p>
        </div>
      </div>
    </article>
  )
}
