import React from 'react'

const App = () => {
  const yourName = 'vaish';
  const yourAim = 'to become independnt';
  const funFact = 'i love responsibilities';

  return (
    <div>
      <h1 style ={{ color: 'blue '}}>{yourName}</h1>
      <h2 style = {{ color: 'green'}}>{yourAim}</h2>
      <p style = {{ color: 'purple'}}>{funFact}</p>
    </div>
  )
}
export default App 