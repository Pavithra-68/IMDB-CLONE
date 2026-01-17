import React, { useEffect, useState } from "react";
import genreids from "../assets/genres.js";
function Watchlist({ watchlist, setWatchlist, handleRemoveMovie }) {
  const [genres, setGenres] = useState(["All Genres"]);
  const [currGenre, setCurrGenre] = useState("All Genres");

  const [search, setSearch] = useState("");
  function handleSearch(e) {
    setSearch(e.target.value);
  }
  function sortIncreasing() {
    let sortIncreasing = watchlist.sort((movieA, movieB) => {
      return movieB.vote_average - movieA.vote_average;
    });
    setWatchlist([...sortIncreasing]);
  }
  function sortDecreasing() {
    let sortDecreasing = watchlist.sort((movieA, movieB) => {
      return movieA.vote_average - movieB.vote_average;
    });
    setWatchlist([...sortDecreasing]);
  }
  useEffect(() => {
    let temp = new Set(
      watchlist.map((movieObj) => {
        return genreids[movieObj.genre_ids[0]];
      })
    );
    setGenres(["All Genres", ...temp]);
    console.log(genres);
  }, [watchlist]);

  return (
    <>
      <div className={"flex justify-center flex-wrap m-4"}>
        {genres.map((genre, index) => (
          <div
            onClick={() => setCurrGenre(genre)}
            key={index}
            className={`flex justify-center items-center h-[3rem] w-[9rem] rounded-xl text-white font-bold mx-4 
      ${genre === currGenre ? "bg-blue-600/50" : "bg-gray-600/50"}`}
          >
            {genre}
          </div>
        ))}
      </div>
      <div className="flex justify-center my-4">
        <input
          onChange={(e) => handleSearch(e)}
          type="text"
          value={search}
          placeholder="Search Movies"
          className="h-[3rem] w-[18rem] bg-gray-200 outline-none px-4"
        ></input>
      </div>
      <div className="overflow-hidden rounded-lg border border-gray-200 m-8">
        <table className="w-full text-gray-500 text-center">
          <thead className="border-b-3">
            <tr>
              <th>Name</th>
              <th className="flex justify-center">
                <div className="p-2">
                  <i
                    onClick={sortIncreasing}
                    className="fa-solid fa-arrow-up"
                  ></i>
                </div>
                <div className="p-2">Rating</div>
                <div className="p-2">
                  <i
                    onClick={sortDecreasing}
                    className="fa-solid fa-arrow-down"
                  ></i>
                </div>
              </th>
              <th>Popularity</th>
              <th>Genre</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {watchlist
              .filter((movieObj) => {
                if (currGenre === "All Genres") return true;
                return genreids[movieObj.genre_ids[0]] === currGenre;
              })
              .filter((movieObj) => {
                return movieObj.original_title
                  .toLowerCase()
                  .includes(search.toLowerCase());
              })
              .map((movie) => {
                return (
                  <tr key={movie.id} className="border-b-2">
                    <td className="flex items-center px-6 py-4">
                      <img
                        src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`}
                        className="'h-[6rem] w-[10rem]"
                      />
                      <div className="mx-4">{movie.original_title}</div>
                    </td>
                    <td>{movie.popularity}</td>
                    <td>{movie.vote_average}</td>
                    <td>{genreids[movie.genre_ids[0]]}</td>
                    <td className="text-red-800">
                      <button
                        onClick={() => handleRemoveMovie({ movieObj: movie })}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Watchlist;
