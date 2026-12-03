
import { useState } from "react";
import { auth, db } from "../firebase.tsx";

import "../styles/signup.css";

function Signup() {
    const [formData, setFormData] = useState({
        studentNumber: "",
        username: "",
        password: "",
        grade: "",
    });

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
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

            {/* RIGHT SIGNUP SECTION */}
            <section className="loginSection">

                <div className="loginHeader">
                    <p>Already have an account?</p>
                    <a href="/">Login</a>
                </div>

                <div className="loginContent">

                    <div className="loginHeading">
                        <p className="loginEyebrow">
                            JOIN WORDWISE
                        </p>

                        <h2>Create your account.</h2>

                        <p>
                            Start your learning journey with WordWise.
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
                                placeholder="Create a username"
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
                                placeholder="Create a password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {/* GRADE */}
                        <div className="formGroup">
                            <label htmlFor="grade">
                                Grade
                            </label>

                            <select
                                id="grade"
                                name="grade"
                                value={formData.grade}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>
                                    Select your grade
                                </option>

                                <option value="1-3">Grade 1-3</option>
                                <option value="4-6">Grade 4-6</option>
                                <option value="7-9">Grade 7-9</option>
                                <option value="10-12">Grade 10-12</option>
                            </select>
                        </div>

                        <button type="submit" className="loginButton">
                            Create Account
                        </button>

                    </form>

                </div>

            </section>

        </main>
    );
}

export default Signup;
