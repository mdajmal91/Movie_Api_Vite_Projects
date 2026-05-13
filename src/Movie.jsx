import React from "react";
import { NavLink } from "react-router-dom";
import { useGlobalContext } from "./Context";
import Search from "./Search";

const Movie = () => {

  const { movie, isLoading, isError } = useGlobalContext();

  if (isLoading) {

    return (
      <div className="loading">
        Loading...
      </div>
    );
  }

  return (

    <section className="container">

      <Search />

      {
        isError.show ? (

          <div className="error-page">

            <h1>Movie Not Found</h1>

            <p>{isError.msg}</p>

          </div>

        ) : (

          <div className="movie-grid">

            {movie.map((curMovie) => {

              const {
                imdbID,
                Title,
                Poster
              } = curMovie;

              const movieName =
                Title.substring(0, 15);

              return (

                <NavLink
                  to={`/movie/${imdbID}`}
                  key={imdbID}
                  className="movie-card"
                >

                  <div className="movie-image">

                    <img
                      src={
                        Poster !== "N/A"
                          ? Poster
                          : "https://via.placeholder.com/500x700?text=No+Image"
                      }
                      alt={Title}
                    />

                  </div>

                  <div className="movie-content">

                    <h2>
                      {
                        Title.length > 15
                          ? `${movieName}...`
                          : movieName
                      }
                    </h2>

                    <button className="btn">
                      Watch Now
                    </button>

                  </div>

                </NavLink>
              );
            })}

          </div>
        )
      }

    </section>
  );
};

export default Movie;