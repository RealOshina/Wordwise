
import { useState } from "react";
import "../styles/login.css";

function Login() {
    const [formData, setFormData] = useState({
        studentNumber: "",
        username: "",
        password: "",
    });

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        console.log(formData);
    }

    return (
        <main className="loginPage">

            {/* LEFT SIDEBAR */}
            <section className="sideBar">

                <div className="brand">
                    <span>WordWise</span>
                </div>

                <div className="sideContent">

                    <div className="intro">
                        <p className="welcomeText">
                            WELCOME TO WORDWISE
                        </p>

                        <h1>
                            A world of words.
                            <br />
                            A little closer.
                        </h1>

                        <p className="introDescription">
                            Discover new words, explore stories,
                            and make every learning moment count.
                        </p>
                    </div>

                    {/* FOUR INFORMATION BOXES */}
                    <div className="infoBoxes">

                        <div className="infoBox wordBox">
                            <span className="boxLabel">WORD OF THE DAY</span>
                            <h3>Curious</h3>
                            <p>Adjective · eager to learn or know.</p>
                            <small>
                                Stay curious. There's always more to discover.
                            </small>
                        </div>

                        <div className="infoBox progressBox">
                            <span className="boxLabel">YOUR JOURNEY</span>
                            <h3>Little steps, big progress.</h3>
                            <p>
                                Every word you learn brings you closer to your goals.
                            </p>
                        </div>

                        <div className="infoBox storyBox">
                            <span className="boxLabel">STORY TIME</span>
                            <h3>A new adventure awaits.</h3>
                            <p>
                                Explore stories and discover vocabulary in context.
                            </p>
                        </div>

                        <div className="infoBox gameBox">
                            <span className="boxLabel">LEARNING BREAK</span>
                            <h3>Ready to play?</h3>
                            <p>
                                Challenge yourself with fun vocabulary games.
                            </p>
                        </div>

                    </div>
                </div>

                <footer className="sideFooter">
                    YOUR PACE. YOUR RHYTHM. YOUR WORDS.
                </footer>

            </section>

            {/* RIGHT LOGIN SECTION */}
            <section className="loginSection">

                <div className="loginHeader">
                    <p>New to WordWise?</p>
                    <a href="/signup">Create an account</a>
                </div>

                <div className="loginContent">

                    <div className="loginHeading">
                        <p className="loginEyebrow">
                            WELCOME BACK
                        </p>

                        <h2>Let's get learning.</h2>

                        <p>
                            Enter your student information to continue.
                        </p>
                    </div>

                    <form
                        className="loginForm"
                        onSubmit={handleSubmit}
                    >

                        {/* STUDENT NUMBER */}
                        <div className="formGroup">
                            <label htmlFor="studentNumber">
                                Student Number
                            </label>

                            <input
                                id="studentNumber"
                                name="studentNumber"
                                type="text"
                                placeholder="Enter your student number"
                                value={formData.studentNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* USERNAME */}
                        <div className="formGroup">
                            <label htmlFor="username">
                                Username
                            </label>

                            <input
                                id="username"
                                name="username"
                                type="text"
                                placeholder="Enter your username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* PASSWORD */}
                        <div className="formGroup">
                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="loginButton">
                            Log in
                        </button>

                    </form>

                </div>

            </section>

        </main>
    );
}

export default Login;
