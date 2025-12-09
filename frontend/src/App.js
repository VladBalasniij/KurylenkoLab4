import React, { useState, useEffect } from 'react';
import { fetchVideos } from './api';
import Register from './components/Register';
import Login from './components/Login';
import VideoList from './components/VideoList';
import VideoUpload from './components/VideoUpload';

function App() {
  const [videos, setVideos] = useState([]);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));
  useEffect(() => {
    fetchVideos().then(setVideos);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Mini YouTube — demo</h1>
      {!user ? (
        <>
          <h3>Register</h3>
          <Register onAuth={(u, token) => { localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(u)); setUser(u); }} />
          <h3>Login</h3>
          <Login onAuth={(u, token) => { localStorage.setItem('token', token); localStorage.setItem('user', JSON.stringify(u)); setUser(u); }} />
        </>
      ) : (
        <>
          <div>Welcome, {user.name} <button onClick={() => { localStorage.clear(); setUser(null); }}>Logout</button></div>
          <VideoUpload onUploaded={(v) => setVideos([v, ...videos])} />
        </>
      )}
      <hr />
      <VideoList videos={videos} />
    </div>
  );
}

export default App;
