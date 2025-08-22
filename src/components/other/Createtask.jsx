import React from 'react'
import Header from './Header'

const Createtask = () => {
  return (
    

      <div className="p-10 bg-black mt-7 rounded">
        <form className="flex  w-full flex-wrap items-start justify-between">
          <div className="w-1/2">
            <div>
              <h3 className="text-sm text-gray-300 mb-0.5">Task Title </h3>
              <input className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" type="text" placeholder="Make a ui design" />
            </div>

            <div>
              <h3>Date</h3>
              <input type="date" className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"/>
            </div>

            <div>
              <h3>Assign to</h3>
              <input type="text" placeholder="employee name" className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" />
            </div>
            <div>
              <h3>Category</h3>
              <input type="text" placeholder="design dev etc" className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" />
            </div>
          </div>

          <div className="w-2/5 flex flex-col items-center">
            <h3>Description</h3>
            <textarea className="text-sm py-1 px-2 w-full h-44 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"></textarea>
          <button className=" items-center bg-emerald-500  py-3 px-5 w-full hover:bg-emerald-700 rounded text-sm mt-4">Create task</button>
          </div>
        </form>
      </div>
   
  )
}

export default Createtask