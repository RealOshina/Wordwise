import { useState } from 'react';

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
        console.log(formData);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label>Student Code</label> <br/>
                <input name='studentCode' type='number' value={formData.studentCode} onChange={handleChange}/>

                <br/>

                <label>Username</label> <br/>
                <input name='username' type='text' value={formData.username} onChange={handleChange}/>

                <br/>

                <label>Password</label> <br/>
                <input name='password' type='password' value={formData.password} onChange={handleChange}/>

                <br/>

                <label>Grade</label> <br/>
                <select name='grade' value={formData.grade} onChange={handleChange}>
                    <option value='Gr.1-3'>Grade 1-3</option>
                    <option value='Gr.4-6'>Grade 4-6</option>
                    <option value='Gr.7-9'>Grade 7-9</option>
                    <option value='Gr.10-12'>Grade 10-12</option>
                </select>

                <br/>

                <input type='submit' />
            </form>
        </div>
    );
}

export default Login;