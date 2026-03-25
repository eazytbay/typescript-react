import { Component } from "react";

// Define props type (empty because no props are passed)
interface CounterProps {}

// Define state type
interface CounterState {
  count: number;
}

// Class component typed with props and state
class Counter extends Component<CounterProps, CounterState> {
  // Initial state
  state: CounterState = {
    count: 0,
  };

  // Increment method
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // Render UI
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;