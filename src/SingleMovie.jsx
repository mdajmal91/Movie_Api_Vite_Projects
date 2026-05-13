import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_URL = `https://www.omdbapi.com/?apikey=7923fbb7&i=`;

const SingleMovie = () => {

  const { id } = useParams();

  const [movie, setMovie] = useState({});

  const [isLoading, setIsLoading] = useState(true);

  const [isError, setIsError] = useState({
    show: false,
    msg: "",
  });

  const getMovie = async (url) => {

    setIsLoading(true);

    try {

      const res = await fetch(url);

      const data = await res.json();

      if (data.Response === "True") {

        setMovie(data);

        setIsError({
          show: false,
          msg: "",
        });

      } else {

        setIsError({
          show: true,
          msg: "Movie Not Found",
        });
      }

      setIsLoading(false);

    } catch (error) {

      console.log(error);

      setIsError({
        show: true,
        msg: "Something went wrong",
      });

      setIsLoading(false);
    }
  };

  useEffect(() => {

    getMovie(`${API_URL}${id}`);

  }, [id]);

  // LOADING

  if (isLoading) {

    return (

      <div className="loading">
        Loading...
      </div>
    );
  }

  // ERROR

  if (isError.show) {

    return (

      <section className="error-page">

        <h1>Movie Not Found</h1>

        <p>{isError.msg}</p>

        <button
          type="button"
          className="back-btn"
          onClick={() => window.location.href = "/"}
        >
          Go Back
        </button>

      </section>
    );
  }

  // SUCCESS

  return (

    <section className="single-movie-section">

      <div className="single-movie-card">

        <div className="single-movie-image">

          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/500x700?text=No+Image"
            }
            alt={movie.Title}
          />

        </div>

        <div className="single-movie-content">

          <h1>{movie.Title}</h1>

          <p>
            <span>Year :</span> {movie.Year}
          </p>

          <p>
            <span>Released :</span> {movie.Released}
          </p>

          <p>
            <span>Genre :</span> {movie.Genre}
          </p>

          <p>
            <span>Language :</span> {movie.Language}
          </p>

          <p>
            <span>Actors :</span> {movie.Actors}
          </p>

          <p>
            <span>Director :</span> {movie.Director}
          </p>

          <p>
            <span>Writer :</span> {movie.Writer}
          </p>

          <p>
            <span>IMDB Rating :</span> {movie.imdbRating}
          </p>

          <p>
            <span>Country :</span> {movie.Country}
          </p>

          <p>
            <span>Runtime :</span> {movie.Runtime}
          </p>

          <p>
            <span>Plot :</span> {movie.Plot}
          </p>

          <button
            type="button"
            className="back-btn"
            onClick={() => window.location.href = "/"}
          >
            Go Back
          </button>

        </div>

      </div>

    </section>
  );
};

export default SingleMovie;