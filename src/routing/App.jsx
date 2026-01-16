import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const data = ([
     {
    id: 1,
    name: "React Basics",
    description: "Covers components, props, state, and JSX for beginners."
  },
  {
    id: 2,
    name: "JavaScript Fundamentals",
    description: "Includes variables, functions, arrays, objects, and ES6 features."
  },
  {
    id: 3,
    name: "CSS Layouts",
    description: "Focuses on Flexbox, Grid, and responsive design techniques."
  },
  {
    id: 4,
    name: "Backend with Node.js",
    description: "Build REST APIs using Express, middleware, and MongoDB."
  }
]);

const App = () => {
  return (
    <div>
        {data.map((ele)=>{
            return <Link to={`/${ele.id}`}>
            <h1>{ele.id}</h1>
            <p>{ele.name}</p>
            </Link>
        })}
    </div>
  )
}

export default App