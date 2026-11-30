import React, { useState ,useEffect } from 'react'
import axios from 'axios'

import Post from '../Posts';





export default function Home() {


    const [Posts, setPosts] = useState([]);

  async function getPosts() {
  try {
 const response = await axios.get(
  "https://dummyjson.com/products?limit=20"
);

setPosts(response.data.products);

  } catch (error) {
    console.log("API Error:", error);

  } finally {
    console.log("Request Finished");
  }
}



    useEffect(() => {

          getPosts();
    },[]);


    

    function handleDelete(id) {
  setPosts(Posts.filter((item) => item.id !== id));
}

function handleUpdate(post) {
  const newTitle = prompt("Enter new product title:", post.title);

  if (newTitle === null || newTitle.trim() === "") {
    return;
  }

  const newPrice = prompt("Enter new product price:", post.price);

  if (newPrice === null || newPrice.trim() === "") {
    return;
  }

  setPosts((prevPosts) =>
    prevPosts.map((item) =>
      item.id === post.id
        ? {
            ...item,
            title: newTitle,
            price: Number(newPrice),
          }
        : item
    )
  );
}



  return (
    <>
    <div className="flex flex-wrap justify-center gap-6 p-5">
      {Posts.map((item) => (
        <div className="w-full sm:w-[45%] lg:w-[22%]" key={item.id}>
          <Post
            post={item}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        </div>
      ))}
    </div>
   
  
  
    </>
  )
}

