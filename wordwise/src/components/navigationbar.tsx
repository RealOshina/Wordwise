import '../styles/navigationbar.css';

function NavigationBar() {
    return (
        <nav className="navigationBar" aria-label="Main navigation">
            <a href='/' className='wordwiseLabel'>Wordwise</a>

            <ul className="navigationList">
                <li>
                    <a href='/dashboard' className='navigationLink'>
                        Dashboard
                    </a>
                </li>

                <li>
                    <a href='/dictionary' className='navigationLink'>
                        Dictionary
                    </a>
                </li>

                <li>
                    <a href='/gamemenu' className='navigationLink'>
                        Games
                    </a>
                </li>

                <li>
                    <a href='/login' className='getStarted'>
                        Get Started
                    </a>
                </li>
            </ul>
        </nav>
    );
}

export default NavigationBar;