import { useState } from "react";
import './App.css'

function App() {
    const [Fullname, setFullname] = useState ("")
    const [BirthDate, setBirthDate] = useState ("")
    const [Age, setAge] = useState ("")

    const addItem = ()=> {
        if (Fullname.trim() ==="") return;
        setItem([...item,Fullname]);

        setFullname ("")

    }
    
    return (
        <div>
            <h1>Who Am i </h1>
            <p>Enter your personal details </p>
            <br />
            <br />
            <br />
            
            <p>Fullname:</p>

            <input 
            type="text" />
            <br />

            <p>BirthDate:</p>
            <input 
            type="date" />
            <br />

            <p>Age:</p>
            <input 
            type="number" 
            />
            <br />
            <br />


            <button>
                Reset
            </button>

       </div>
    )
}
export  default App