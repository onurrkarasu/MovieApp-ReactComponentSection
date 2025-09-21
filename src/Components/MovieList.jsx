import React from "react";
import Movie from "./Movie";

const MovieList = () => {
  const movie_list = [
    {
      id: 1,
      imageUrl: "/img/1.jpg",
      baslik: "Kaptan Amerika",
      aciklama: "Guzel Bir Film",
      is_active: true,
      is_new: true,
    },
    {
      id: 2,
      imageUrl: "/img/2.jpg",
      baslik: "Araba Hırsızları",
      aciklama: "Guzel Bir Film",
      is_active: true,
      is_new: true,
    },
    {
      id: 3,
      imageUrl: "/img/3.jpg",
      baslik: "The Codes Of War",
      aciklama: "Guzel Bir Film",
      is_active: true,
      is_new: true,
    },
    {
      id: 4,
      imageUrl: "/img/4.jpg",
      baslik: "Moana",
      aciklama: "Guzel Bir Film",
      is_active: true,
      is_new: true,
    },
  ];

  return (
    <div className="container">
      <h2 className="title">Movie List</h2>
      {movie_list.length === 0 ? (
        <div>Film Bulunumadı</div>
      ) : (
        <div className="movie-list row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4">
          {movie_list.map((movie) => (
            <Movie key={movie.id} movieObj={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieList;
