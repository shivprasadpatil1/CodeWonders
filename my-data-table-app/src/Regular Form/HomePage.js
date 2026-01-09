import React from 'react';
import Navbar from '../component/Navbar';
const HomePage = () => {
  // Inline styles object for the background and other elements
  const homeStyle = {
    background: 'linear-gradient(to bottom, #D3A6FF, #6A2D91)', // Light to dark purple gradient
    minHeight: '100vh',  // Full viewport height
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  };
  const headerStyle = {
    fontSize: '2rem',
    color: '#fff',  // White text color for the header
  };
  const contentStyle = {
    fontSize: '1.2rem',
    color: '#fff',  // White text color for the content
  };
  return (
    <div>
        <Navbar/>
    <div style={homeStyle}>  {/* Applying the inline style here */}
  <header style={headerStyle}>  {/* Applying the header style */}
    <h1
      style={{
        color: 'black',  // Text color
        fontWeight: 'bold',  // Making the text bold
        fontSize: '2.5rem',  // Adjusting the font size (optional)
        textAlign: 'center',  // Centering the text (optional)
      }}
    >
      CodeWonders
    </h1>
  </header>
  <section style={contentStyle}>  {/* Applying the content style */}
    {/* <p>Info</p> */}
  </section>
</div>
</div>
  );
};
export default HomePage;