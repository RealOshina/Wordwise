import '../styles/footer.css'

function Footer() {
    return (
        <footer className='footerBox'>
            <div className='footerTop'>
                <div className='footerBrand'>
                    <a href='/' className='footerLogo'>WordWise</a>

                    <p className='footerDescription'>
                        A little English, every day.
                    </p>

                    <p className='footerSlogan'>
                        A calmer way to learn. A brighter way forward.
                    </p>
                </div>

                <div className='footerColumn'>
                    <h3>Explore</h3>
                    <a href='/gamemenu'>Learning games</a>
                    <a href='/dictionary'>Word dictionary</a>
                    <a href='/progress'>Your progress</a>
                </div>

                <div className='footerColumn'>
                    <h3>WordWise</h3>
                    <a href='/about'>Our approach</a>
                    <a href='/team'>Meet the team</a>
                    <a href='/contact'>Get in touch</a>
                </div>

                <div className='footerColumn'>
                    <h3>Your space</h3>
                    <a href='/signup'>Create an account</a>
                    <a href='/login'>Log in</a>
                    <a href='/support'>Help & support</a>
                </div>
            </div>

            <div className='footerContact'>
                <p>Have a question, idea, or feedback?</p>
                <a href='mailto:YOUR_EMAIL_HERE'>
                    Contact us →
                </a>
            </div>

            <div className='footerBottom'>
                <p>© 2026 WordWise. Made with care.</p>

                <div className='footerLegal'>
                    <a href='/privacy'>Privacy policy</a>
                    <a href='/terms'>Terms of use</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;