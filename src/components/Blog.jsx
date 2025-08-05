import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Spinner from './Spinner';
import Card from './Card';

const Blog = () => {
  // consume
  const {posts , loading} = useContext(AppContext) ;  


  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {
        loading ? (<Spinner/>) : (
        posts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <p className="text-xl text-gray-500 font-medium">No Post Found</p>
            <p className="text-gray-400 mt-2">Check back later for amazing content!</p>
          </div>
        ) :
        (
          <div className="space-y-6">
            {posts.map((post)=>{
              return (
                <Card key={post.id} post={post} />
              )
            })}
          </div>
        )
        ) 
      }
    </div>
  )
}

export default Blog
