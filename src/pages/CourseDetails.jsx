import React from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router';

const CourseDetails = () => {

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

const {Id} = useParams();
const location = useLocation();
//console.log(useLocation());
const navigate = useNavigate();

const goHome = () => {
   navigate('/');
}

const course_details = arr.filter((data) => data.Id == Id );
  return (
    <div className='bg-black px-10 py-5 w-full h-screen'>
      <div>
        <div className='bg-white rounded-[5px] p-5 shadow-2xl w-fit m-auto'>
            <h1 className='font-bold uppercase text-3xl text-center underline underline-offset-4 mb-4'>Course Details</h1>
            <h5>Course Id: {Id}</h5>
            <h2>Course Name: {course_details[0].Name}</h2>
            {location.pathname != '/CourseDetails/3' && <>
                <h4>Course Duration: {course_details[0].Duration}</h4>
                <h3>Course Fee: {course_details[0].Fee}</h3>
            </>} 
            <div>
              <div className='flex justify-between gap-1'>
                <button className='bg-green-600 px-5 py-4 text-center text-white text-[14px] font-medium rounded-[3px] mt-2.5 cursor-pointer hover:bg-green-700 transition'><Link to='/Store'>All Courses</Link></button>
                <button onClick={goHome} className='bg-green-600 px-5 py-4 text-center text-white text-[14px] font-medium rounded-[3px] mt-2.5 cursor-pointer hover:bg-green-700 transition'>Go Home</button>
              </div>
            </div> 
        </div>
      </div>
    </div>
  )
}

export default CourseDetails