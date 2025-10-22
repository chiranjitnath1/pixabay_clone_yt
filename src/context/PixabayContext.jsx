import React, { createContext, useEffect, useState } from 'react'
export const PixabayState = createContext();

const PixabayContext = (props) => {
    const [fetchImage, setFetchImage] = useState([]);
    const [imageQuery, setImageQuery] = useState("yellow+flowers");
    const api_key = "52868749-4407bd26c91dc42b984e26115"
    //const default_cat = "yellow+flowers"
    useEffect(() => {
      const getImage = async () => {
         const response = await fetch(`https://pixabay.com/api/?key=${api_key}&q=${imageQuery}&image_type=photo&pretty=true&per_page=30`);
         const data = await response.json();
         //console.log(data.hits);
         setFetchImage(data.hits);
      }
      getImage();
    }, [imageQuery])

    const getImageByCategory = async (cat) => {
         const response = await fetch(`https://pixabay.com/api/?key=${api_key}&category=${cat}&image_type=photo&pretty=true&per_page=30`);
         const data = await response.json();
         //console.log(data.hits);
         setFetchImage(data.hits);
    }

  return (
    <PixabayState.Provider value={{ fetchImage, getImageByCategory, setImageQuery }}>
       {props.children}
    </PixabayState.Provider>
  )
}

export default PixabayContext