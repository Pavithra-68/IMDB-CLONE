import React from 'react'

function Pagination({left,right,page}) {
  return (
    <div className='bg-gray-900/60 p-4 m-8 flex justify-center gap-4'>
        <div onClick={left} className='hover:cursor-pointer hover:scale-130 duration-300'><i  className="fa-solid fa-backward"></i></div>
        <div className='font-bold'>{page}</div>
        <div onClick={right} className='hover:cursor-pointer hover:scale-130 duration-300'><i className="fa-solid fa-forward"></i></div>
    </div>

  )
}

export default Pagination