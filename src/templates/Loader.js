import React from 'react';

const Loader = () => {
  return (
    <div style={styles.overlay}>
      <img src={'/images/logo.svg'} style={styles.loader}/>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: '#171414',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  loader: {
    
    width: '118px',
    height: '55px',
    animation: 'spin 1.5s ease-in-out infinite',
  },
};
const styleSheet = document.styleSheets[0];
const keyframes =
  `@keyframes spin {
    0% {
        transform: scale(1);
        opacity: 1;
      }
      50% {
        transform: scale(1.1);
        opacity: .8;
      }
      100% {
        transform: scale(1);
        opacity: 1;
      }

  }`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

export default Loader;