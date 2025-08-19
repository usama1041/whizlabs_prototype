import React from 'react';

export default function App(){
  return (
    <div style={{fontFamily:'Segoe UI, Roboto, sans-serif',padding:20}}>
      <h1>Whizlabs-style Prototype</h1>
      <p>Dashboard stub — Lab launcher and progress</p>
      <button onClick={()=>alert('Start Lab clicked — will call backend /labs/sessions')}>Start Lab</button>
    </div>
  );
}
