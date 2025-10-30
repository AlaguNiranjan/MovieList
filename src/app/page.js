"use client"


import Image from "next/image";
import { useState } from "react";
import MovieCard from "./components/MovieCard";

export default function Home() {
  const [search, setSearch] = useState("")

  const movies = [
    { id: 1, name: "Maharaja", rate: "4.9/5⭐", image: "/maharaja.jpeg" },
    { id: 2, name: "Avengers Endgame", rate: "4.6/5⭐", image: "/AvengEnd.jpeg" },
    { id: 3, name: "Interstellar", rate: "4.9/5⭐", image: "/interstellar.jpeg" },
    { id: 4, name: "Jhon Wick", rate: "4.7/5⭐", image: "/jhonwick.jpeg" },
    { id: 5, name: "Pursuite of Happiness", rate: "4.5/5⭐", image: "/POH.jpeg" }


  ];

  const filteredMovies = movies.filter((movies) =>
    movies.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
<main >
    <div className="flex flex-col gap-4 items-center m-10 ">

      <h1 className="font-bold text-2xl  dark:text-white text-gray-700">MY TOP 5 MOVIES</h1>

      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-2 border rounded-lg w-72 text-black dark:text-white"
      />
  </div>
      <div className="flex flex-wrap gap-6 justify-center mt-6">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movies) => (
            <MovieCard
              key={movies.id}
              name={movies.name}
              rate={movies.rate}
              image={movies.image}
            />
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-300">No MoviesfilteredMovies found 😔</p>
        )}

      </div>
  
    </main>
  );
};
