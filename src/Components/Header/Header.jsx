import React from 'react';

const Header = () => {
    return (
        <header className="header">
            <div className="name">
                Ivaneko Volodymyr
            </div>
            <div className="nav">
                <div className="nav-item">
                    <a href="#work">Work</a>
                    <div className="underline"></div>
                </div>
                <div className="nav-item">
                    <a href="#skills">Skills</a>
                    <div className="underline"></div>
                </div>
                <div className="nav-item">
                    <a href="#about">About</a>
                    <div className="underline"></div>
                </div>
                <div className="nav-item">
                    <a href="#contact">Contact</a>
                    <div className="underline"></div>
                </div>
            </div>
        </header>
    );
}

export default Header;
