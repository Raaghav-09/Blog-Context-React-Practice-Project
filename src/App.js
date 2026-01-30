import {useContext, useEffect } from "react"
import Blog from "./components/Blog"
import Header from "./components/Header"
import Pagination  from "./components/Pagination"
import { AppContext } from "./context/AppContext"

export default function App() {
  // Consume
  const {fetchBlogPost} = useContext(AppContext)

  useEffect(()=>{
    fetchBlogPost(1) ;
  },[fetchBlogPost]) ;

  return(
    <div>
      <Header />
      <Blog />
      <Pagination />
    </div>
  )
}
