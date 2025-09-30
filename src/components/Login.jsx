import {useState} from  'react';

const Login = () => {
 const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const submit = async (e, name, password) => {
    e.preventDefault();
    console.log(name, password);

    const response = await fetch('http://test.com/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({username: name, password})
    });

    const result = await response.json();

    console.log(result);
  }

  return (
    <>
    <form onSubmit={(e) => submit(e, username, password)}>

    <input type='text' placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)}/>
    <input type='password' placeholder='Enter Password' value={password} onChange={(e) => setPassword(e.target.value)}/>
    <button>Submit</button>
    </form>
    </>
  )
}

export default Login;