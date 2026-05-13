import React from "react";
import { FaSearch } from "react-icons/fa";
import { useGlobalContext } from "./Context";

const Search = () => {

  const {
    query,
    setQuery,
    isError,
  } = useGlobalContext();

  return (

    <section className="search-section">

      <h2>
        Search Your Favorite Movies
      </h2>

      <form
        onSubmit={(e) => e.preventDefault()}
      >

        <div className="search-box">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search Movies..."
            value={query}
            onChange={(e) =>
              setQuery(e.target.value)
            }
          />

        </div>

      </form>

      <div className="card-error">

        <p>
          {isError.show && isError.msg}
        </p>

      </div>

    </section>
  );
};

export default Search;