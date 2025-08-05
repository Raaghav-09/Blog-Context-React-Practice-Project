import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Pagination = () => {
  const {page,handlePageChange , totalPages} = useContext(AppContext) ; 
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-center space-x-4">
        {page > 1 && 
          <button 
            onClick={()=>handlePageChange(page-1)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            ← Previous
          </button>
        }

        <div className="bg-gray-100 px-4 py-2 rounded-lg">
          <p className="text-gray-700 font-medium">
            Page <span className="text-blue-600 font-bold">{page}</span> of <span className="text-blue-600 font-bold">{totalPages}</span>
          </p>
        </div>

        {page < totalPages && 
          <button 
            onClick={()=>handlePageChange(page+1)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Next →
          </button>
        }
      </div>
    </div>
  )
}

export default Pagination
