import React, { useState } from 'react';
import { register } from '../api';

export default function Register({ onAuth }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    const res = await register({ name, email, password });
    if (res.token) onAuth(res.user, res.token);
    else alert(JSON.stringify(res));
  };
  return (
    <form onSubmit={submit}>
      <input required placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input required type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button>Register</button>
    </form>
  );
}
