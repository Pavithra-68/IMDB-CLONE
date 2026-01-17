import React from "react";
import MovieCard from "./MovieCard";
import { useEffect,useState } from "react";
import axios from 'axios';
import Pagination from "./Pagination";

function Movies({handleAddMovie,handleRemoveMovie,watchlist}) {
  const [movies,setMovies]=useState([]);
  const [page,setPage]=useState(1);
  function backwardIcon(){
    if(page!==1){
      setPage(page-1)
    }
    
  }
  function forwardIcon(){
    setPage(page+1);
  }
  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=99519119441d7c7f6fe2ab367990ffed&language=en-US&page=${page}
`
      )
      .then(function (res) {
        setMovies(res.data.results);
      });
  },[page]);
  return (
    <>
      <div className="p-5">
        <div className="text-2xl m-5 font-bold text-center">
          Trending Movies
        </div>
        <div className="flex flex-row flex-wrap justify-around gap-8">
          {movies.map((movieObj)=>{
            return <MovieCard key ={movieObj.id} poster_path={movieObj.poster_path} original_title={movieObj.original_title} page={page} handleAddMovie={handleAddMovie} handleRemoveMovie={handleRemoveMovie} movie={movieObj} watchlist={watchlist}/>
          })}
        </div>
      </div>
      <Pagination left={backwardIcon} right={forwardIcon} page={page}/>
    </>
  );
}

export default Movies;
