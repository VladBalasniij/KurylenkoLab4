import React, { useState } from 'react';
import { uploadVideo } from '../api';

export default function VideoUpload({ onUploaded }) {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const token = localStorage.getItem('token');

  const submit = async (e) => {
    e.preventDefault();
    if (!title) return alert('Title required');
    const fd = new FormData();
    fd.append('title', title);
    if (file) fd.append('video', file);
    const res = await uploadVideo(fd, token);
    if (res._id) {
      onUploaded(res);
      setTitle('');
      setFile(null);
    } else alert(JSON.stringify(res));
  };

  return (
    <form onSubmit={submit}>
      <h3>Upload video</h3>
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input type="file" accept="video/*" onChange={e=>setFile(e.target.files[0])} />
      <button>Upload</button>
    </form>
  );
}
