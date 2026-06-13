import React from 'react'

export const Cards = (props) => {
  return (
    <>
    <a href={props.e.url} target='_blank'>
     <div className='h-40 w-44 overflow-hidden rounded-xl'>
        <img className='h-full w-full object-cover' src={props.e.download_url} alt='' />
      </div>
      <h2 className='font-lg font-bold text-white text-center py-5'>{props.e.author}</h2>
      </a>
      </>
  )
}
