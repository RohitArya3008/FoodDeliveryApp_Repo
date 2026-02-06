import React from 'react';

function Restaurant() {
  const styles = {
    container: {
      fontSize: '10px',
      backgroundColor: 'rgb(250, 246, 6)',
      fontFamily: 'Arial, sans-serif',
    },
    buttons: {
      margin: 'auto',
      backgroundColor: 'rgb(250, 246, 6)',
      textAlign: 'center',
      padding: '15px 0',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
    },
    button: {
      backgroundColor: 'rgb(253, 130, 22)',
      color: 'rgb(255, 255, 255)',
      borderColor: 'black',
      borderRadius: '5px',
      height: '36px',
      width: '120px',
      borderStyle: 'solid',
      borderWidth: '1px',
      cursor: 'pointer',
      transition: 'background-color 0.15s, color 0.15s, transform 0.2s',
      margin: '5px',
    },
    buttonHover: {
      backgroundColor: 'red',
      color: 'white',
      transform: 'scale(1.1)',
    },
    buttonActive: {
      opacity: '0.6',
    },
    buttonLarge: {
      width: '140px',
    },
    firstSection: {
      backgroundColor: '#ff6701',
      fontSize: '2vw',
      color: 'white',
      padding: '50px',
      position: 'relative',
      height: '45%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    caption: {
      marginTop: '20px',
      fontSize: '1.2rem',
    },
    startButton: {
      backgroundColor: 'white',
      width: '30%',
      fontSize: '1.5rem',
      height: '50px',
      position: 'absolute',
      bottom: '20px',
      color: 'black',
      textAlign: 'center',
      lineHeight: '50px',
      borderRadius: '5px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    startButtonHover: {
      backgroundColor: 'red',
      color: 'white',
    },
    rightSection: {
      width: '30%',
    },
    secondSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gridGap: '20px',
      textAlign: 'center',
      margin: '2%',
    },
    img: {
      width: '100%',
      height: 'auto',
      borderRadius: '8px',
      transition: 'transform 0.3s ease-in-out',
      marginBottom: '40px',
    },
    imgHover: {
      transform: 'scale(1.1)',
    },
    heading: {
      margin: '30px',
      textAlign: 'center',
    },
    mediaQuery: {
      '@media screen and (max-width: 768px)': {
        secondSection: {
          gridTemplateColumns: 'repeat(2, 1fr)',
        },
        firstSection: {
          fontSize: '3vw',
          flexDirection: 'column',
        },
        startButton: {
          fontSize: '1rem',
        },
      },
    },
  };

  return (
    <div style={styles.container}>
      {/* Navigation Buttons */}
      <div style={styles.buttons}>
        <button style={styles.button}>HOME</button>
        <button style={styles.button}>Login</button>
        <button style={styles.button}>Reg</button>
        <button style={{ ...styles.button, ...styles.buttonLarge }}>Contact Us</button>
        <button style={styles.button}>About</button>
      </div>

      {/* First Section (Header with Image) */}
      <div style={styles.firstSection}>
        <div>
          <p>Your Own Family Restaurant!</p>
          <p style={styles.caption}>
            Fresh, Hygienic, and Contactless is our motto to deliver Healthy
            Food at your doorsteps.
          </p>
          <div
            style={styles.startButton}
            onMouseEnter={(e) => (e.target.style = styles.startButtonHover)}
            onMouseLeave={(e) => (e.target.style = styles.startButton)}
          >
            START ORDERING
          </div>
        </div>
        <div style={styles.rightSection}>
          <img
            src="delivery-removed.png"
            alt="man delivering food"
            style={styles.img}
          />
        </div>
      </div>

      {/* Top Categories Section */}
      <h1 style={styles.heading}>Top Categories To Order From</h1>
      <div style={styles.secondSection}>
        <div>
          <img src="one.jpg" alt="Paneer Frankie" style={styles.img} />
          <p>Paneer Frankie</p>
        </div>
        <div>
          <img src="two.jpg" alt="Spring Roll" style={styles.img} />
          <p>Spring Roll</p>
        </div>
        <div>
          <img src="three.jpg" alt="White Sauce Pasta" style={styles.img} />
          <p>White Sauce Pasta</p>
        </div>
        <div>
          <img
            src="four.jpg"
            alt="Masala Dosa"
            style={{ ...styles.img, marginBottom: '60px' }}
          />
          <p>Masala Dosa</p>
        </div>
      </div>
    </div>
  );
}

export default Restaurant;
