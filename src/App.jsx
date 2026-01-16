import React, { useState } from 'react'
import Input from './todos/Input'
import List from './todos/List'

const App = () => {
  
  const [text,settext]=useState('');
  const [todos,settodos]=useState([]);
  const [edit,setedit] = useState(null);
  // console.log(todos)

  return (
    <div>
       <Input setedit = {setedit} edit = {edit} settodos = {settodos} todos = {todos} text={text} settext={settext} ></Input>
       <List setedit = {setedit} settext = {settext} settodos = {settodos} todos = {todos}></List>
    </div>
  )
}

export default App