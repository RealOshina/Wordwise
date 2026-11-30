import pictureA from '../assets/pictureA.jpg';

import '../styles/homepage.css'

import NavigationBar from "../components/navigationbar";

function Homepage() {
    return (
        <div>
            <NavigationBar />

            <div className='firstBox'>
                <div>
                    <p className='p1'>A LITTLE ENGLISH EVERYDAY</p>
                    <h1 className='h1'>Small steps.<br/>Brighter possibilities.</h1>
                    <p className='p2'>
                        Build your English, one feel-good moment at a time. Play,
                        discover new words, and see your confidence grow in a
                        learning space that moves at your pace.
                    </p>
                    <button type='button' className='btn1'>Start your learning journey</button>
                    <a href='/dictionary' className='a1'>Explore words</a>
                    <p className='p7'>Your pace. Your level. Your little daily win.</p>
                </div>
     
                <div>
                    <img src={pictureA} alt='Picture of student studying' className='pic1'/>
                    <div className='boxA'>
                        <p className='p3'>A LITTLE PROGRESS</p>
                        <p className='p4'>A lot of possibility.</p>
                    </div>
                    <div className='boxB'>
                        <p className='p5'>Made for real life</p>
                        <p className='p6'>Just a little, everyday.</p>
                    </div>
                </div>
            </div>

            <div className='secondBox'>
                <p className='p8'>WHY WORDWISE</p>
                <h1 className='h2'>More confidence. Less pressure</h1>
                <p className='p9'>Everything you need to turn a little pratice into a lasting habit.</p>
                <div className='b1'>
                    <p className='p10'>01</p>
                    <p className='p3'>WORDS FOR YOUR WORLD</p>
                    <h2 className='h3'>Build a useful vocabulary</h2>
                    <p className='p11'>
                        Discover everyday words, save your favorites,<br />
                        and bring them back when you need them.
                    </p>
                    <a href='/dictionary' className='a2'>Explore</a>
                </div>
                <div className='b2'>
                    <p className='p10'>02</p>
                    <p className='p3'>PRATICE THE FEELS LIKE PLAY</p>
                    <h2 className='h3'>Keep your curiousity alive</h2>
                    <p className='p11'>
                        Try bite-sized games and listening activities<br />
                        that make showing up feel a little easier.
                    </p>
                    <a href='/gamemenu' className='a2'>Explore</a>
                </div>
                <div className='b3'>
                    <p className='p10'>03</p>
                    <p className='p3'>PROGRESS YOU CAN FEEL</p>
                    <h2 className='h3'>Grow at your own pace</h2>
                    <p className='p11'>
                        Find your level, set a daily goal, and see<br />
                        your effort up add up, one small win at a time.
                    </p>
                    <a href='/progress' className='a2'>Explore</a>
                </div>
            </div>

            {/*
            <a href='/'>Homepage</a>|
            <a href='/dashboard'>Dashboard</a>|
            <a href='/dictionary'>Dictionary</a>|
            <a href='/gamemenu'>GameMenu</a>|
            <a href='/login'>Login</a>|
            <a href='/signup'>Signup</a>|
            <a href='/progress'>Progress</a>|
            <a href='/settings'>Settings</a>|
            <a href='/level'>Level</a>
            */}
        </div>
    );
}

export default Homepage;