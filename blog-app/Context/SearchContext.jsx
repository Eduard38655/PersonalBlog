import { createContext, useEffect, useState } from "react";

export const SearchContext = createContext();

function SearchData({ children }) {
  const [SearchPost, SetSearchPost] = useState("");
  const [SearchCategory, SetSearchCategoty] = useState("");

  useEffect(() => {
    console.log(SearchCategory);
  }, [SearchCategory]);
  return (
    <>
      <SearchContext.Provider
        value={{ SearchPost, SetSearchPost, SearchCategory, SetSearchCategoty }}
      >
        {children}
      </SearchContext.Provider>
    </>
  );
}

export default SearchData;
