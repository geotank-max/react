import React, { Component } from 'react';

export default class Counter extends Component {
    // 1. Initialize state inside a constructor
    constructor(props) {
        super(props);
        this.state = {
            count: 0
        };
    }

    render() {
        return (
            <div>
                <h2>Count: {this.state.count}</h2>
                <button onClick={() => this.setState({ count: this.state.count + 1 })}>
                    Add 1
                </button>
            </div>
        );
    }
}