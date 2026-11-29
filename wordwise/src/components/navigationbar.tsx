import '../styles/navigationbar.css';

function NavigationBar() {
    return (
        <nav className="navigationBar">
            <a href='/' className='wordwiseLabel'>Wordwise</a>
            
            <ul className="navigationList">
                <li><a href='/dashboard' className='navigationLink'>Dashboard</a></li>
                <li><a href='/dictionary' className='navigationLink'>Dicionary</a></li>
                <li><a href='/gamemenu' className='navigationLink'>Game</a></li>
                <li><a href='/login' className='getStarted'>Get Started</a></li>
            </ul>
        </nav>
    );
}

export default NavigationBar;