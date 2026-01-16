import React from 'react'

const List = ({todos,settodos,setedit,settext}) => {
  return (
    <div>
        {
            todos.map((ele)=>{
                return <ul>
                    <li>{ele.text}</li>
                    <button onClick={()=>{
                       setedit(ele.id);
                       settext(ele.text);
                    }}>edit</button>
                    <button onClick={()=>{
                      settodos(todos.filter(del=>del.id != ele.id));
                    }}>delete</button>
                </ul>
            })
        }
    </div>
  )
}

export default List