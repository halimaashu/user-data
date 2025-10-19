import React, { useState } from 'react';
import './Signup.css';

const Signup = () => {
  const [name, setName] = useState(""); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleChange = (e) => {
    setName(e.target.value);
  };
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(name);
    console.log(email);
    console.log(password);
  };

  return (
    <div className="sign">
      <h1>Sign in now form</h1>
      <div className="conatiner">
        <form onSubmit={submitHandler}>
        <div>
          <label htmlFor="name">Name:</label>
          <input 
            type="text" 
            name="name" 
            id="name" 
            value={name} 
            onChange={handleChange} 
          />
        </div>
        <div>
          <label htmlFor="email">email:</label>
          <input 
            type="email" 
            email="email" 
            id="email" 
            value={email} 
            onChange={handleEmailChange} 
          />
        </div>
        <div>
          <label htmlFor="password">password:</label>
          <input 
            type="password" 
            password="password" 
            id="password" 
            value={password} 
            onChange={handlePasswordChange} 
          />
        </div>
        <button className='signinButton' type="submit">Sign-up</button>
      </form>
      </div>
    </div>
  );
};

export default Signup;
