import React from 'react';

export default function VideoList({ videos=[] }) {
  return (
    <div>
      <h2>Videos</h2>
      {videos.map(v => (
        <div key={v._id} style={{ border: '1px solid #ccc', padding: 10, margin: 10 }}>
          <h4>{v.title}</h4>
          <div>By: {v.owner?.name || 'Unknown'}</div>
          {v.url && <video src={v.url.replace(/^\/+/,'/')} controls width="320" />}
          <div>{v.description}</div>
        </div>
      ))}
    </div>
  );
}
