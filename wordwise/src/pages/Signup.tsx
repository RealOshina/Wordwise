
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Signup as createAccount } from "../auth";

import "../styles/signup.css";

function Signup() {
    const [formData, setFormData] = useState({
        studentId: "",
        username: "",
        password: "",
        grade: "",
    });

    const navigate = useNavigate();

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const result = await createAccount(formData);

        if (result.success) {
            alert(`Account created! Your Student ID is ${result.studentId}`);
            navigate("/");
        } else {
            alert(result.message);
        }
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
                            <h3>Keen</h3>
                            <p>Adjective · very interested or wanting something.</p>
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
                    DOOM. BOOM. ZOOM.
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
                            <label htmlFor="studentId">
                                Student ID
                            </label>

                            <input
                                id="studentId"
                                name="studentId"
                                type="text"
                                placeholder="Enter your student ID"
                                value={formData.studentId}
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
                                minLength={6}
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

                                <option value="Gr1-3">Grade 1-3</option>
                                <option value="Gr4-6">Grade 4-6</option>
                                <option value="Gr7-9">Grade 7-9</option>
                                <option value="Gr10-12">Grade 10-12</option>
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
