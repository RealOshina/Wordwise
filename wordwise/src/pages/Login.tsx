import { useState } from 'react';

import '../styles/login.css';

function Login() {
    const [formData, setFormData] = useState({
        studentCode: '',
        username: '',
        password: '',
        grade: '',
    });

    function handleChange(e:any) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]:value }));
    }

    function handleSubmit(e:any) {
        e.preventDefault();
        //console.log(formData);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor='studentCode'>Student Code</label> <br/>
                <input id='studentCode' name='studentCode' type='number' value={formData.studentCode} onChange={handleChange} required/>

                <br/>

                <label htmlFor='username'>Username</label> <br/>
                <input id='username' name='username' type='text' value={formData.username} onChange={handleChange} required/>

                <br/>

                <label htmlFor='password'>Password</label> <br/>
                <input id='password' name='password' type='password' value={formData.password} onChange={handleChange} required/>

                <br/>

                <label htmlFor='grade'>Grade</label> <br/>
                <select id='grade' name='grade' value={formData.grade} onChange={handleChange} required>
                    <option value='Gr.1-3'>Grade 1-3</option>
                    <option value='Gr.4-6'>Grade 4-6</option>
                    <option value='Gr.7-9'>Grade 7-9</option>
                    <option value='Gr.10-12'>Grade 10-12</option>
                </select>

                <br/>

                <input type='submit' value='Login'/>
            </form>
        </div>
    );
}

export default Login;