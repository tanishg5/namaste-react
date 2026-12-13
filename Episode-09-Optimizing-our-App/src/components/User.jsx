import { useState, useEffect } from "react";
 
const User = (props) => {
    const [count] = useState(0);
    const [count2] = useState(1);
    // how do make api call using useEffect hook.
    // without dependency array at every render useEffect runs
    // with dependency array - empty only run once at first render
    // with filled dependency array - whenever it changes ( for example - count ) it runs
    useEffect(()=> {
      // API Call
      const timer = setInterval(()=>{
        console.log("Namaste React");
      }, 1000);
      // called when unmounting this component
      return ()=>{
        clearInterval(timer);
       console.log("useEffect return");
      }
    }, [])
    return (
        <div className="user-card">
            <h1>count: {count}</h1>
            <h2>Name: {props.name}</h2>
            <h3>Location: Bengaluru</h3>
            <h4>Contact: @akshaymarch7</h4>
        </div>
    )
}

export default User;