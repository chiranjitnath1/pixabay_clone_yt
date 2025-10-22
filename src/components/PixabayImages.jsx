import React, { useContext } from "react";
import PixabayContext, { PixabayState } from "../context/PixabayContext";

const PixabayImages = () => {
  const {fetchImage, getImageByCategory, setImageQuery} = useContext(PixabayState);
  //console.log(data);

  return (
    <>
      <div>
        <h1 className="font-bold text-center text-orange-500 text-4xl">PixabayImages</h1>
        <div className="mt-6 mb-6">
          <div className="flex justify-center gap-2.5">
            <button onClick={()=>getImageByCategory("nature")} type="button" className="bg-blue-700 active:bg-transparent focus:bg-transparent border-2 border-blue-700 rounded-xl px-5 py-3 text-center font-medium text-white cursor-pointer">Nature</button>
            <button onClick={()=>getImageByCategory("travel")} type="button" className="bg-pink-700 active:bg-transparent focus:bg-transparent border-2 border-pink-700 rounded-xl px-5 py-3 text-center font-medium text-white cursor-pointer">Travel</button>
            <button onClick={()=>getImageByCategory("food")} type="button" className="bg-orange-700 active:bg-transparent focus:bg-transparent border-2 border-orange-700 rounded-xl px-5 py-3 text-center font-medium text-white cursor-pointer">Food</button>
            <button onClick={()=>getImageByCategory("buildings")} type="button" className="bg-red-700 active:bg-transparent focus:bg-transparent border-2 border-red-700 rounded-xl px-5 py-3 text-center font-medium text-white cursor-pointer">Buildings</button>
            <button onClick={()=>getImageByCategory("animals")} type="button" className="bg-green-700 active:bg-transparent focus:bg-transparent border-2 border-green-700 rounded-xl px-5 py-3 text-center font-medium text-white cursor-pointer">Animals</button>
            <button onClick={()=>getImageByCategory("health")} type="button" className="bg-yellow-700 active:bg-transparent focus:bg-transparent border-2 border-yellow-700 rounded-xl px-5 py-3 text-center font-medium text-white cursor-pointer">Health</button>
            <button onClick={()=>getImageByCategory("education")} type="button" className="bg-cyan-700 active:bg-transparent focus:bg-transparent border-2 border-cyan-700 rounded-xl px-5 py-3 text-center font-medium text-white cursor-pointer">Education</button>
            <button onClick={()=>getImageByCategory("music")} type="button" className="bg-violet-700 active:bg-transparent focus:bg-transparent border-2 border-violet-700 rounded-xl px-5 py-3 text-center font-medium text-white cursor-pointer">Music</button>
            <button onClick={()=>getImageByCategory("science")} type="button" className="bg-purple-700 active:bg-transparent focus:bg-transparent border-2 border-purple-700 rounded-xl px-5 py-3 text-center font-medium text-white cursor-pointer">Science</button>
          </div>
        </div>
        <div className="mt-2.5 mb-6">
          <div className="flex justify-center">
             <input onFocus={(e)=>setImageQuery(e.target.value)} className="border-2 rounded-xl border-white font-normal text-xl bg-slate-400 px-5 py-4 w-1/2" type="text" placeholder="Search by Category"/>
          </div>
        </div>
        <div className="grid grid-cols-4 grid-rows-2 gap-5">
          {fetchImage.map((item)=>{
            return <div key={item.id} className="w-[300px]">
               <img className="h-full w-full object-cover" src={item.largeImageURL} alt="item.tags"/>
            </div>
          })}
        </div>
      </div>
    </>
  );
};

export default PixabayImages;
