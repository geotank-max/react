import react, { Component } from 'react';

export default class ThemeSwitcher extends Component {
    constructor(props) {
        super(props);
        // 1. Initialize boolean state inside an object
        this.state = {
            isDarkMode : false
        };
    }

    toggleTheme = () => {
        this.setState({ isDarkMode: !this.state.isDarkMode });
    };

    render() {
        const {isDarkMode} = this.state;

        const containerStyle = {
            backgroundColor: isDarkMode ? '#222222' : '#ffffff',
            color: isDarkMode ? '#ffffff' : '#000000',
            padding: '40px',
            textAlign: 'center',
            minHeight: '200px',
            transition: 'all 0.3s ease'
        };

        return (
            <div style={containerStyle}>
                <h2>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</h2>
                <p>Click the button to switch themes.sdfasfdafadfdadf</p>

                <button onClick={this.toggleTheme}>
                    Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
                </button>
            </div>
        );
    }
}