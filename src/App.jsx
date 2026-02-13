import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'

export default function App() {
  const [yesPressed, setYesPressed] = useState(false)
  const [noCount, setNoCount] = useState(0)
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  const handleNoClick = () => {
    setNoCount(noCount + 1)
    moveNoButton()
  }

  const moveNoButton = () => {
    // Generate random x and y coordinates within a reasonable range
    // We want it to be erratic but stay somewhat visible or at least annoying
    const x = Math.random() * 200 - 100 // -100 to 100
    const y = Math.random() * 200 - 100 // -100 to 100
    // Alternatively, we could just let it go anywhere in the viewport, but relative is easier to manage alongside the "Yes" button growth

    // Let's try larger jumps as the count increases
    const multiplier = Math.min(noCount * 2 + 1, 10);
    const newX = (Math.random() - 0.5) * 300 * multiplier;
    const newY = (Math.random() - 0.5) * 300 * multiplier;

    setNoBtnPosition({ x: newX, y: newY })
  }

  const handleYesClick = () => {
    setYesPressed(true)
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffb7b2', '#ff6961', '#ff0000', '#ffffff']
    })
  }

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
      "Plsss? :((",
    ]
    return phrases[Math.min(noCount, phrases.length - 1)]
  }

  // Floating elements (flowers, hearts)
  const floatingElements = [
    { emoji: "🌹", left: "10%", top: "10%", delay: 0 },
    { emoji: "💐", left: "80%", top: "15%", delay: 2 },
    { emoji: "🌸", left: "20%", top: "80%", delay: 4 },
    { emoji: "🌺", left: "75%", top: "70%", delay: 1 },
    { emoji: "💖", left: "50%", top: "5%", delay: 3 },
    { emoji: "🌷", left: "5%", top: "50%", delay: 5 },
    { emoji: "🌻", left: "90%", top: "40%", delay: 2.5 },
    { emoji: "🥀", left: "30%", top: "30%", delay: 1.5, hidden: !yesPressed }, // Only happy flowers ideally, but rose is classic
    { emoji: "🫶", left: "60%", top: "90%", delay: 3.5 },
  ]

  return (
    <div className="flex flex-col items-center justify-center min-h-screen h-screen overflow-hidden px-4 relative bg-gradient-to-br from-valentine-white to-valentine-pink">

      {/* Background Floating Elements */}
      {floatingElements.map((el, index) => (
        <motion.div
          key={index}
          initial={{ y: 0, opacity: 0.5 }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.5, 0.8, 0.5],
            rotate: [0, 10, -10, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: el.delay,
            ease: "easeInOut"
          }}
          className="absolute text-4xl pointer-events-none select-none opacity-50 blur-[1px]"
          style={{ left: el.left, top: el.top }}
        >
          {el.emoji}
        </motion.div>
      ))}

      <div className="z-10 flex flex-col items-center w-full max-w-2xl text-center">
        {yesPressed ? (
          <>
            <motion.img
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
              alt="Bears kissing"
              className="h-[200px] rounded-lg shadow-lg mb-8 border-4 border-white"
            />
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold text-center text-valentine-red font-pacifico drop-shadow-sm"
            >
              Knew you would say yes!!! &lt;3
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-2xl"
            >
              💐🌹🌸🌺🌷🌻
            </motion.div>
          </>
        ) : (
          <>
            <motion.img
              key={noCount} // Re-render animation on change
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={noCount === 0 ? "https://media.tenor.com/VIChDQ6ejRQAAAAi/jumping-bear-hearts-no-png.gif" : "https://media.tenor.com/f1xnRxTRxLAAAAAi/bear-boss-boss-bear.gif"}
              alt="Cute bear asking"
              className="h-[200px] rounded-lg shadow-xl mb-8 object-cover border-4 border-white transform transition-transform hover:scale-105"
            />
            <h1 className="text-3xl md:text-5xl font-bold text-center mb-8 text-rose-600 font-indie drop-shadow-sm">
              Will you be my Valentine?
            </h1>

            <div className="flex flex-wrap flex-col md:flex-row gap-4 items-center justify-center w-full relative min-h-[100px]">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-all z-20 ${noCount > 0 ? 'absolute' : ''}`}
                style={{
                  fontSize: Math.min(noCount * 5 + 16, 120), // Cap font size
                  padding: `${Math.min(noCount * 5 + 12, 100)}px ${Math.min(noCount * 10 + 24, 200)}px`, // Cap padding slightly to keep it on screen longer
                  zIndex: 20,
                  boxShadow: '0 0 20px rgba(72, 187, 120, 0.5)'
                }}
                onClick={handleYesClick}
                layout // Helps with smooth layout transitions
              >
                YES
              </motion.button>

              <motion.button
                animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onMouseEnter={moveNoButton} // Move on hover!
                onTouchStart={moveNoButton} // Move on touch!
                onClick={handleNoClick}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-all z-10"
              >
                {getNoButtonText()}
              </motion.button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
