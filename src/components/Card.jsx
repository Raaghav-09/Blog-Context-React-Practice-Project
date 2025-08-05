import React from 'react'

const Card = ({post}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 mb-6 border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-blue-600 transition-colors cursor-pointer">
        {post.title}
      </h3>
      <div className="flex items-center text-sm text-gray-600 mb-3">
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium mr-3">
          {post.category}
        </span>
        <span className="mr-3">
          By <span className="font-medium text-gray-800">{post.author}</span>
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-4">
        Posted On {post.date}
      </p>
      <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>
      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag , index)=>{
          return (
            <span key={index} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer">
              #{tag}
            </span>
          )
        })}
      </div>


    </div>
  )
}

export default Card
