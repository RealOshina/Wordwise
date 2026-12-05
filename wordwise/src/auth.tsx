
import { database } from "./firebase";

import {
    doc,
    getDoc,
    setDoc
} from "firebase/firestore";

type FormData = {
    studentId: string;
    username: string;
    password: string;
    grade: string;
};

const validGrades = [
    "Gr1-3",
    "Gr4-6",
    "Gr7-9",
    "Gr10-12"
];

// SIGNUP
export async function Signup(formData: FormData) {
    try {
        const studentId = formData.studentId.trim();
        const username = formData.username.trim();
        const password = formData.password;
        const grade = formData.grade;

        if (!studentId || !username || !password || !grade) {
            throw new Error("Please fill in all fields.");
        }

        if (username.length < 3) {
            throw new Error("Username must have at least 3 characters.");
        }

        if (password.length < 6) {
            throw new Error("Password must have at least 6 characters.");
        }

        if (!validGrades.includes(grade)) {
            throw new Error("Invalid grade.");
        }

        const userRef = doc(database, "users", studentId);

        const existingUser = await getDoc(userRef);

        if (existingUser.exists()) {
            throw new Error("This Student ID is already registered.");
        }

        await setDoc(userRef, {
            studentId,
            username,
            password,
            grade,

            score: 0,
            gold: 0,

            knownVocab: {},

            ownedNameTag: {
                "0": true,
                "-1": false
            },

            nametag: "0"
        });

        return {
            success: true,
            studentId
        };

    } catch (error) {
        console.error("Signup error:", error);

        return {
            success: false,
            message: error instanceof Error
                ? error.message
                : "Signup failed."
        };
    }
}


// LOGIN
export async function Login(
    studentId: string,
    username: string,
    password: string
) {
    try {
        studentId = studentId.trim();
        username = username.trim();

        if (!studentId || !username || !password) {
            throw new Error("Please fill in all fields.");
        }

        const userRef = doc(database, "users", studentId);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            throw new Error("Student ID does not exist.");
        }

        const userData = userSnap.data();

        if (userData.username !== username) {
            throw new Error("Incorrect username.");
        }

        if (userData.password !== password) {
            throw new Error("Incorrect password.");
        }

        return {
            success: true,
            user: userData
        };

    } catch (error) {
        console.error("Login error:", error);

        return {
            success: false,
            message: error instanceof Error
                ? error.message
                : "Login failed."
        };
    }
}
