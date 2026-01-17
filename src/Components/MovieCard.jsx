import React,{useState} from "react";
import Watchlist from "./Watchlist";
function MovieCard({poster_path, original_title,handleAddMovie,handleRemoveMovie, movie,watchlist}) {
  console.log('MovieCard')
  function doesContain(movie){
    for(let i=0;i<watchlist?.length;i++){
      if(watchlist[i].id == movie.id){
        return true
      }
    }
    return false
  }  
  return (
    <div
      className="relative h-[40vh] w-[200px] bg-center bg-cover rounded-xl 
                 hover:cursor-pointer hover:scale-110 duration-300 group"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/${poster_path})`,
      }}
    >
      {!doesContain(movie) ? (
        <div onClick={()=> handleAddMovie({movieObj:movie})} className="absolute top-2 right-2">
          <i className="fa-solid fa-circle-plus text-white text-xl"></i>
          <span
            className="absolute right-0 mt-1 hidden group-hover:block
                     bg-black text-white text-xs px-2 py-1 rounded"
          >
            Add
          </span>
        </div>
      ) : (
        <div onClick={()=>handleRemoveMovie({movieObj:movie})} className="absolute top-2 right-2">
          <i className="fa-solid fa-circle-minus text-white text-xl"></i>
          <span
            className="absolute right-0 mt-1 hidden group-hover:block
                     bg-black text-white text-xs px-2 py-1 rounded"
          >
            Remove
          </span>
        </div>
      )}
      <div
        className="absolute bottom-0 left-0 text-white text-xl w-full p-2 
                      text-center bg-gray-900/60 rounded-b-xl"
      >
        {original_title}
      </div>
    </div>
  );
}

export default MovieCard;
