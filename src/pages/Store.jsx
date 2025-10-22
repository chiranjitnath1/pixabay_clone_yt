import React from 'react'
import { Link, useNavigate, useParams } from 'react-router'

const Store = () => {

const arr = [
    {
      Id: "1", 
      Name: "MERN", 
      Duration:"6 months", 
      Fee: 2000
    },
    {
      Id: "2", 
      Name: "MEAN", 
      Duration:"6 months", 
      Fee: 3000
    },
    {
      Id: "3", 
      Name: "REACT", 
      Duration:"6 months", 
      Fee: 4000
    },
    {
      Id: "4", 
      Name: "FULLSTACK", 
      Duration:"6 months", 
      Fee: 5000
    },
];

const navigate = useNavigate();
const goHome = () => {
   navigate('/');
}

  return (
    <>
      <div className='w-full h-screen bg-black'>
          <div className='flex justify-between py-5 px-10'>
             <div className='bg-white rounded-[5px] p-5 shadow-2xl w-1/3'>
                <ul>
                   {arr.map((data,index)=>{
                      return <li key={index} className='border-b-[1px] border-b-gray-200'>
                          <Link to={`/CourseDetails/${data.Id}`} className='font-medium text-[18px] text-black block p-1'>{data.Name}</Link>
                      </li>
                   })}
                </ul>
                <div>
                  <button onClick={goHome} className='bg-green-600 px-5 py-4 text-center text-white text-[14px] font-medium rounded-[3px] mt-3.5 cursor-pointer hover:bg-green-700 transition'>Go Home</button>
                </div>
             </div>
          </div>
      </div>
    </>
  )
}

export default Store