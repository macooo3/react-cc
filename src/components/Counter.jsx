import { useState } from "react"


function Counter(){
    const [user, setUser] = useState({name:"Iman", age:17})
    const [array, setArray] = useState([])
    function handleClick(counter) {
        if (counter=== "add") {
           setUser({...user, age: user.age +1})
        }
        else {
            return null
        }
    }



    return (
        <>
        <h1>Counter: {user.age}, new {array}</h1>
        <button onClick={()=> handleClick("add")}>Increment</button>
        <button onClick={()=> handleClick("sub")}>Decrement</button>
        <button onClick={()=> handleClick()}>Reset</button>
        <button onClick={()=> setArray(prevArr=> ([...prevArr, "M"]))} >yummy</button>

        </>
    )
}

export default Counter