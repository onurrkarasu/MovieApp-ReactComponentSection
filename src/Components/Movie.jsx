import React from "react";

const Movie = ({ id, movieObj }) => {
  return (
    <div className="col">
      {movieObj.is_active && (
        <div className="card movie position-relative">
          <img src={movieObj.imageUrl} alt="" className="card-img-top" />
          <div className="card-body">
            <h2 className="h4 card-title">{movieObj.baslik}</h2>
            <p className="card-text">{movieObj.aciklama}</p>
            {movieObj.is_new && (
              <span className="position-absolute top-0 end-0 badge bg-danger m-1">
                New
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Movie;
