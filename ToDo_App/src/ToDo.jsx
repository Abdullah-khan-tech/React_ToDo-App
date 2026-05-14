import {useState} from 'react';

function ToDo(){
 const [newToDo, setNewToDo] =useState("");
 const [todos, setToDos] = useState([]);

const handleSubmit= (e)=>{
e.preventDefault();
if(newToDo){
    setToDos([... todos, {text : newToDo , completed : false}])
    setNewToDo("")
}
}
const handleDelet=(index)=>{
 const updatedTodos = todos.filter((_, i) => i !== index);
        setToDos(updatedTodos);
}

    return(
        <div> 
            <h2>To-Do</h2>
            <form onSubmit={handleSubmit}>
               <input type="text"
                placeholder="Add new ToDo"
                value={newToDo}
                onChange={(e)=> setNewToDo(e.target.value)}
                />
               <button type="submit">Add ToDo</button>


            </form>

            <ul>
                {todos.map((todo,index)=>(
                    <li key={index}>
                        <span>{todo.text}</span>
                        <button onClick={() => handleDelet(index)}>Delete </button>
                    </li>
                ))}
            </ul>


        </div>
    )
}

export default ToDo;