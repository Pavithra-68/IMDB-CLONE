import React,{useState,useEffect} from "react";
import Navbar from "./Components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Watchlist from "./Components/Watchlist";
import Movies from "./Components/Movies";
import Banner from "./Components/Banner";
import "./App.css";
function App() {
  const [watchlist,setWatchlist]=useState([])
  function handleAddMovie({movieObj}){
     let newWatchlist=[...watchlist,movieObj]
     localStorage.setItem('movies',JSON.stringify(newWatchlist));
     setWatchlist(newWatchlist)
     console.log(watchlist)
  }
  function handleRemoveMovie({movieObj}){
    let filterWatchlist=watchlist.filter((movie)=>{
      return movie.id!=movieObj.id
    })
    localStorage.setItem('movies',JSON.stringify(filterWatchlist))
    setWatchlist(filterWatchlist);
  }
  useEffect(()=>{
    setWatchlist(JSON.parse(localStorage.getItem('movies')))
  },[])
  return (
    <>
     <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Banner />
              <Movies handleAddMovie={handleAddMovie} handleRemoveMovie={handleRemoveMovie} watchlist={watchlist}/>
            </>
          }
        />
        <Route path="/watchlist" element={<Watchlist watchlist={watchlist} setWatchlist={setWatchlist} handleRemoveMovie={handleRemoveMovie}/>} />
      </Routes>
    </>
  );
}
//https://api.themoviedb.org/3/movie/popular?api_key=99519119441d7c7f6fe2ab367990ffed&language=en-US&page=1

export default App;
