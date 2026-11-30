import pictureA from '../assets/pictureA.jpg';
import pictureB from '../assets/pictureB.jpg';

import '../styles/homepage.css'

import NavigationBar from '../components/navigationbar';
import Footer from '../components/footer'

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

            <div className='thirdBox'>
                <h1 className='p12'>"</h1>
                <h1 className='h2'>
                    Star curious. There's always<br /> 
                    something new to discover
                </h1>
                <p className='p13'>A LITTLE REMAINDER FROM WORDWISE</p>
            </div>

        <div className='fourthBox'>
            <p className='p14'>THE PEOPLE BEHIND WORDWISE</p>

            <h1 className='h2'>Made with care. Built around you.</h1>

            <div className='fourthContent'>
                <div className='fourthLeft'>
                    <img src={pictureB} alt='People learning together' className='pic2'/>

                    <p className='p15'>Different perspectives. One shared love of learning.</p>
                </div>

                <div className='fourthRight'>
                    <h2 className='h4'>Good learning starts with good people.</h2>

                    <p className='p16'>
                        Meet the minds that bring a little delight to your day,
                        combining thoughtful teaching with friendly design.
                    </p>

                    <div className='fourthRow'>
                        <h3>Learning & curriculum</h3>
                        <p>Clear lessons. Useful language. Real-life confidence.</p>
                    </div>

                    <div className='fourthRow'>
                        <h3>Product & design</h3>
                        <p>A welcoming space that makes learning feel simple.</p>
                    </div>

                    <div className='fourthRow'>
                        <h3>Engineering</h3>
                        <p>The thoughtful details that keep your journey moving.</p>
                    </div>
                </div>
            </div>
        </div>

        <div className='fifthBox'>
            <p className='p17'>LEARNER FEEDBACK</p>

            <div className='fifthHeading'>
                <h1 className='h2'>Little wins. Real possibilities.</h1>
                <p className='p18'>SAMPLE STORIES FOR PREVIEW</p>
            </div>

            <div className='feedbackCards'>
                <div className='feedback1'>
                    <p className='p19'>“</p>
                    <p className='p20'>
                        "I used to forget new words as soon
                        as I learned them. Now I have a little
                        routine I actually look forward to."
                    </p>
                    <h3 className='h5'>Finding the right words</h3>
                    <p className='p21'>Nong Mix</p>
                </div>

                <div className='feedback2'>
                    <p className='p19'>“</p>
                    <p className='p20'>
                        "The small lessons fit into my day.
                        A few minutes of practice feels
                        a lot better than putting it off."
                    </p>
                    <h3 className='h5'>Making a habit stick</h3>
                    <p className='p21'>Nong Keen</p>
                </div>

                <div className='feedback3'>
                    <p className='p19'>“</p>
                    <p className='p20'>
                        "Seeing my progress reminds me
                        that I'm moving forward, even when
                        I'm only taking small steps."
                    </p>
                    <h3 className='h5'>Growing in confidence</h3>
                    <p className='p21'>Nong Sumparott</p>
                </div>
            </div>
        </div>

        <div className='sixthBox'>
            <div>
                <h1 className='h6'>
                    Your next chapter starts<br />
                    with one little step.
                </h1>

                <p className='p22'>
                    Make a little room for English. We'll meet you where you are.
                </p>
            </div>

            <a href='/dictionary' className='a3'>
                Get started with WordWise →
            </a>
        </div>

        <Footer />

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