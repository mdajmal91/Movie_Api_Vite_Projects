import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const API_URL =
  `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}`;

const AppContext = createContext();

function AppProvider({ children }) {

  const [isLoading, setIsLoading] = useState(true);

  const [movie, setMovie] = useState([]);

  const [query, setQuery] = useState("batman");

  const [isError, setIsError] = useState({
    show: false,
    msg: "",
  });

  // Fetch Movies

  const getMovies = async (url) => {

    setIsLoading(true);

    try {

      const res = await fetch(url);

      const data = await res.json();

      // SUCCESS

      if (
        data.Response === "True" &&
        data.Search.length > 0
      ) {

        setMovie(data.Search);

        setIsError({
          show: false,
          msg: "",
        });

      } else {

        // ERROR

        setMovie([]);

        setIsError({
          show: true,
          msg: "Movie Not Found",
        });
      }

      setIsLoading(false);

    } catch (error) {

      console.log(error);

      setMovie([]);

      setIsLoading(false);

      setIsError({
        show: true,
        msg: "Something went wrong",
      });
    }
  };

  useEffect(() => {

    const timer = setTimeout(() => {

      getMovies(`${API_URL}&s=${query}`);

    }, 500);

    return () => clearTimeout(timer);

  }, [query]);

  return (

    <AppContext.Provider
      value={{
        movie,
        isLoading,
        isError,
        query,
        setQuery,
      }}
    >

      {children}

    </AppContext.Provider>
  );
}

// Custom Hook

const useGlobalContext = () => {

  return useContext(AppContext);
};

export {
  AppContext,
  AppProvider,
  useGlobalContext,
};