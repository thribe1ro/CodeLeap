import { useState } from "react";

import style from './Signup.module.css'

function Signup({ onEnter }) {
  const [username, setUsername] = useState('');
  
  function submit() {
    localStorage.setItem('username', username);
    onEnter();
  }

  return (
    <div className={style.content}>
      <h1>Welcome to CodeLeap network!</h1>
      <div className={style.group1}>
        <h1>Please enter your username</h1>
        <input type='text' placeholder='John doe' value={username} onChange={(e) => setUsername(e.target.value)}/>
        <div className={style.group2}>
          <button className={`${style.btnSubmit} ${username ? style.btnActive : ""}`} type='submit' disabled={!username}  onClick={submit}>ENTER</button>
        </div>
        </div>
    </div>
  );
}

export default Signup