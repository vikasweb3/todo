import React from 'react'

const Input = ({text,settext,todos,settodos,edit,setedit}) => {
  return (
    <div>
        <input value={text} onChange={(e)=>{
            settext(e.target.value);
        }} type="text" />
        <button onClick={()=>{
           if(text.trim()!==''){
            if(edit){
             settodos(todos.map((item)=>{
                return item.id == edit ? {...item,text:text}:item
             }))
           }else{
             settodos([...todos,{id:Date.now(),text}]);
           }
           }
           settext('');
           setedit(null)
        }}>{edit?'update':'add'}</button>
    </div>
  )
}

export default Input