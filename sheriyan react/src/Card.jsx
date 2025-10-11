import React from 'react'

const Card = (props) => {
    console.log(props.photo)  
  return (
    <div className='mr-7 bg-white text-black inline-block p-6 text-center rounded m-5'>
        <img className='ml-4 h-32 w-32 rounded-full mb-3' src={props.profile_photo} alt="" />
        <h1 className='text-2xl font-semibold mb-4'>{props.user} Surname</h1>
        <h4>{props.profession}</h4>
         <h2>{props.city}, {props.age}</h2>
         <button className='bg-emerald-700 text-white px-4 py-2 rounded  font-medium mt-5'>Add friend</button>

    </div>
  )
}

export default Card