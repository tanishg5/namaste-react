import User from "./User";
import UserClass from "./UserClass";
import React from "react";
import {component} from "react"
// class About extends React.Component
// about class component
class About extends React.Component {
    constructor (props) {
        super(props)
        // console.log("Parent constructor called")
    }
    componentDidMount() {
        // console.log("parent component did mount");
    }
    render() {
        // console.log("parent render");
        return (
            <div>
                <h1>About</h1>
                <h2>This is Namaste React Webseries</h2>
                {/* we are using this class component twice right that means we are creating two different instances of that class */}
                <UserClass name={"Tanish Gupta"} />
            </div>
        )
    }
}

/* 
- Parent Constructor 
- Parent render 

  - Tanish constructor - first child
  - Tanish render - first child

  - preksha constructor - second child
  - preksha render - second child
  <over here diff is calculated - reconciliation figure - virtual DOM>
  
  <DOM UPDATED - IN SINGLE BATCH> <OPTIMIZING PERFORMANCE OF REACT APPLICATION>
  - preksha ComponentDidMount & Tanish ComponentDidMount - first and second both mount together

- Parent ComponentDidMount



*/


// const About = () => {
//     return (
//     <div>
//         <h1>About</h1>
//         <h2>This is Namaste React Webseries</h2>
//         <User name={"Tanish Gupta"}/>
//         {/* we are using this class component twice right that means we are creating two different instances of that class */}
//         <UserClass name={"Tanish Gupta"}/>
//         <UserClass name={"Preksha Gupta"}/>
//     </div>
//    )
// }

export default About;