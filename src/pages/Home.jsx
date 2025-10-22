import React from 'react'
import { useNavigate } from 'react-router'

const Home = () => {
  const navigate = useNavigate();

  const goBack = () => {
     navigate (-1);
  }

  return (
    <div className='w-full h-screen bg-slate-50'>
      <div className='py-7 px-5'>
         <h1 className='text-3xl text-center font-bold underline underline-offset-4'>This is the Homepage</h1>
          <div className='flex justify-center'>
            <div className='table m-auto mt-2.5'>
              <button onClick={goBack} className='bg-green-600 px-5 py-4 text-center text-white text-[14px] font-medium rounded-[3px] mt-2.5 cursor-pointer hover:bg-green-700 transition'>Go Back</button>
            </div>
          </div>
      </div>
    </div>
  )
}

export default Home