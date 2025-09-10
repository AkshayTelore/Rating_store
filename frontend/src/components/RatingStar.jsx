import React from 'react'
export default function RatingStar({value, onRate}){
  const stars = [1,2,3,4,5]
  return (
    <div>
      {stars.map(s=> <button key={s} onClick={()=>onRate(s)}>{s <= value ? '★' : '☆'}</button>)}
    </div>
  )
}
