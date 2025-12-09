import React, { Component } from 'react';

export class LifeCycleMethod extends Component {
  /** 1. Mounting Phase */

  // Called first when the component is created
  constructor(props: any) {
    super(props);
    this.state = {
      users: [],
      userId: null,
    };
    console.log('Constructor: Initialize state');
  }

  // Update state based on new props before render (rarely used)
  static getDerivedStateFromProps(nextProps: any, prevState: any) {
    console.log('getDerivedStateFromProps: Sync state with props if needed');
    if (nextProps.userId && nextProps.userId !== prevState.userId) {
      return { userId: nextProps.userId };
    }
    return null; // no change
  }

  // Called after first render
  componentDidMount() {
    console.log('componentDidMount: Component mounted, fetch users');
    this.fetchUser();
    // Example: starting a timer
    this.timerId = setInterval(() => console.log('Timer tick'), 5000);
  }

  // Fetch user data from API
  async fetchUser() {
    const users = await fetch('https://jsonplaceholder.typicode.com/users', {
      method: 'GET',
    });
    const userList = await users.json();
    this.setState({ users: userList });
  }

  /** 2. Updating Phase */

  // Decide whether to re-render the component
  shouldComponentUpdate(nextProps: any, nextState: any) {
    console.log('shouldComponentUpdate: Decide if re-render is needed');
    // Only re-render if users array changes
    return nextState.users !== this.state.users;
  }

  // Capture information from DOM before it updates
  getSnapshotBeforeUpdate(prevProps: any, prevState: any) {
    console.log('getSnapshotBeforeUpdate: Capture DOM info before update');
    if (prevState.users.length < this.state.users.length) {
      // Example: capture scroll height
      return document.documentElement.scrollHeight;
    }
    return null;
  }

  // Called after re-render
  componentDidUpdate(prevProps: any, prevState: any, snapshot: any) {
    console.log('componentDidUpdate: Component updated');
    if (snapshot !== null) {
      console.log('Previous scroll height:', snapshot);
    }
  }

  /** 3. Unmounting Phase */

  // Called before the component is removed
  componentWillUnmount() {
    console.log('componentWillUnmount: Cleanup before unmounting');
    clearInterval(this.timerId); // stop the timer
  }

  /** Render method */
  render() {
    console.log('Render: UI is rendered');
    return (
      <div>
        <h2>Users List</h2>
        {this.state.users.length > 0 ? (
          <ul>
            {this.state.users.map((user: any) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        ) : (
          <p>Loading users...</p>
        )}
      </div>
    );
  }
}

export default LifeCycleMethod;
