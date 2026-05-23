import { useState } from "react"

const App = () => {
  const [input, setInput] = useState('')
  const [todo , setTodo] = useState([]);

  const addTodo = (event)=>{
    event.preventDefault()
    console.log(input);
    setTodo([...todo , input])

    setInput('');
    
  }


  const updateTodo = (feature , index)=> {
    console.log(feature , index);

    if(feature === 'delete'){
      todo.splice(index , 1);
      setTodo([...todo])
      return
    }

    const updatedVal = prompt("enter updated val" , todo[index])
    todo.splice(index , 1 , updatedVal)
    setTodo([...todo])
    
  }
  return (
    <>
      <h1>Todo App</h1>
      <form onSubmit={addTodo}>
        <input type="text" placeholder="enter todo"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Add Todo</button>
      </form>

      <ol>
        {todo.map((item , index) => {
          return <li key={index}>{item}
          <button onClick={()=>updateTodo('delete' , index)}>delete</button>
          <button onClick={()=>updateTodo('edit' , index)}>edit</button>
          
          </li>
        })}
      </ol>




    </>
  )
}

export default App