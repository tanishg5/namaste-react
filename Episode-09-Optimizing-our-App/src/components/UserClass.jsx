// class based component
import React from "react"

class UserClass extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            userInfo: {
                login: "",
                id: "",
            },
         count: 0,
        }
        // console.log(this.props.name + "child constructor");
    }

    async componentDidMount() {
        // console.log(this.props.name + "child component did mount");
        // Api call

        // const data = await fetch("https://api.github.com/users/tanish");
        // const json = await data.json();
        // this.setState({
        //     userInfo: json,
        // })

        // this.timer = setInterval(()=> {
        //  console.log("Namaste React OP")
        // }, 1000)
    }

    componentDidUpdate () {
        console.log("Component Did Update");
    }

    componentWillUnmount() {
        // clearInterval(this.timer);
        console.log("component get unmount");
    }

    // this render method returns a piece of jsx 
    render() {
        // destructuring of the props
        const { name, location } = this.props;
        // destructing of the state variables in classed based component
        const { count } = this.state; // then use it instead of {this.state.count}
        // console.log( this.props.name + "child render");
        return (
            <div className="user-card">
                <h1>count: {this.state.count}</h1>
                <button onClick={() => {
                    // NEVER UPDATE STATE VARIABLES DIRECTLY
                    // react gives you the access to an important function /* this.setState() */
                    this.setState({
                        count: this.state.count + 1,
                    })
                }}>
                    Count increase
                </button>
                <h2>Name: {this.state.userInfo.login}</h2>
                <h3>Location: Bengaluru</h3>
                <h4>Contact: @akshaymarch7</h4>
            </div>
        )
    }
}

export default UserClass;