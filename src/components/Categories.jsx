import React from 'react'
import { use } from 'react';
import { NavLink } from 'react-router-dom';


const categoryPromise = fetch("/categories.json").then(res=>res.json());
function Categories() {
  const categories = use(categoryPromise);
  return (
    <div>
        <h1 className=" font-bold mb-4">All Categories({categories.length})</h1>
        {
          categories.map((category)=>(
            <div key={category.id} className="p-4 rounded hover:bg-gray-200 mb-2">
              <h2 className="text-accent font-semibold"><NavLink to={`/category/${category.id}`}>{category.name}</NavLink></h2>
            </div>
          ))
        }
    </div>
  )
}

export default Categories
