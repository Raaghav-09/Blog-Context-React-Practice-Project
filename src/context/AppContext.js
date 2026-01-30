import { createContext, useState, useCallback } from "react";
import { baseUrl } from "../baseUrl";

// Step 1 :- Create Context
export const AppContext = createContext();

function AppContextProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [posts, setPost] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);

  // filling up data
  const fetchBlogPost = useCallback(async (page = 1) => {
    setLoading(true);
    let url = `${baseUrl}?page=${page}`


    try {
      const result = await fetch(url);
      const data = await result.json();
      console.log(data);
      setPage(data.page);
      setPost(data.posts);
      setTotalPages(data.totalPages)
    }
    catch (error) {
      console.log(`Error in fetching data`);
      setPage(1);
      setPost([]);
      setTotalPages(null);
    }
    setLoading(false);
  }, []);

  function handlePageChange(page) {
    setPage(page);
    fetchBlogPost(page);
  }

  const value = {
    posts,
    setPost,
    loading,
    setLoading,
    page,
    setPage,
    totalPages,
    setTotalPages,
    fetchBlogPost,
    handlePageChange
  }

  // Step 2 :- Apply Provider 
  return <AppContext.Provider value={value}>
    {children}
  </AppContext.Provider>

}

export default AppContextProvider;