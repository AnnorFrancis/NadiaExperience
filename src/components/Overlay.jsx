import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Overlay() {
  const [step, setStep] = useState('landing');
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const noBtnRef = useRef(null);

  const fireConfetti = () => {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      var particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ff0844', '#ffb199', '#f6d365', '#fda085', '#fecfef']
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ff0844', '#ffb199', '#f6d365', '#fda085', '#fecfef']
      });
    }, 250);
  };

  const handleNoHover = () => {
    // Generate a random position to jump to
    // We restrict it so it doesn't go completely out of bounds
    const rx = (Math.random() - 0.5) * 300; 
    const ry = (Math.random() - 0.5) * 200;
    setNoPosition({ x: rx, y: ry });
  };

  const handleYes = () => {
    setStep('finale');
    fireConfetti();
  };

  return (
    <div className="overlay">
      <AnimatePresence mode="wait">
        {step === 'landing' && (
          <motion.div 
            key="landing"
            className="overlay-content"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <motion.h1 
              className="greeting"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Hi Nadia,
            </motion.h1>
            
            <motion.p 
              className="message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              I wanted to make something truly special, colorful, and unique—just to catch your eye. 
              <br/><br/>
              A little digital wonderland built just to make you smile.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <button className="btn-primary" onClick={() => setStep('question')}>
                Continue <Heart className="icon" style={{color: 'white', display: 'inline', marginLeft: '5px', width: '18px', verticalAlign: 'middle'}}/>
              </button>
            </motion.div>
          </motion.div>
        )}

        {step === 'question' && (
          <motion.div 
            key="question"
            className="overlay-content"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <h1 className="greeting" style={{fontSize: '2.5rem', marginBottom: '2rem'}}>
              I have a question...
            </h1>
            <p className="message" style={{fontSize: '1.4rem', fontWeight: 500, color: '#ff0844'}}>
              Do you want to be my friend?
            </p>
            
            <div className="buttons">
              <button className="btn-primary" onClick={handleYes}>
                Yes!
              </button>
              
              <motion.button 
                ref={noBtnRef}
                className="btn-secondary" 
                onMouseEnter={handleNoHover}
                onClick={handleNoHover} // Just in case she taps it on mobile
                animate={{ x: noPosition.x, y: noPosition.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{ position: noPosition.x !== 0 ? 'absolute' : 'relative' }}
              >
                No
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 'finale' && (
          <motion.div 
            key="finale"
            className="overlay-content"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring", bounce: 0.5 }}
          >
            <PartyPopper size={64} color="#ff0844" style={{margin: '0 auto 1rem auto'}} />
            <h1 className="greeting" style={{fontSize: '3.5rem'}}>
              Yay!
            </h1>
            <p className="message" style={{fontSize: '1.3rem'}}>
              That's the best choice you could have made! <br/>
              I'm really looking forward to getting to know you better.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
