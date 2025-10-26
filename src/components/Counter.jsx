import React from "react";
import '../App.css'

export default class Counter extends React.Component {
  state = { count: 0 };

  handleClick = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div>
        <h1>Simple counter app</h1>
        <button onClick={this.handleClick}>Click here</button>
        <p>{this.state.count}</p>
      </div>
    );
  }
}