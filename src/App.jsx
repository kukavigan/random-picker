import { useState } from 'react'
import './App.css'
import vigan from './assets/faces/vigan.jpeg'
import eris from './assets/faces/eris.jpeg'
import blend from './assets/faces/blend.jpeg'
import bardh from './assets/faces/bardh.jpeg'

function App() {
  
  const friends = [
    { name: 'Vigan', face: vigan },
    { name: 'Eris', face: eris },
    { name: 'Blend', face: blend },
    { name: 'Bardh', face: bardh }
  ]

  const [displayedFriend, setDisplayedFriend] = useState({ name: '?', face: '' })
  const [isRolling, setIsRolling] = useState(false)

  const handleRoll = () => {
    setIsRolling(true)

    const randomIndex = Math.floor(Math.random() * friends.length)
    const winner = friends[randomIndex]

    
    let intervalId = setInterval(() => {
      const randomFriend = friends[Math.floor(Math.random() * friends.length)]
      setDisplayedFriend(randomFriend)
    }, 100)

    
    setTimeout(() => {
      clearInterval(intervalId)
      setDisplayedFriend(winner)
      setIsRolling(false)
    }, 5500)
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Random Picker 🎲</h1>
        <p>Pick a friend fairly</p>
      </header>

      <main className="main-content">
        <div className={`dice-card ${isRolling ? 'rolling' : ''} ${!isRolling && displayedFriend.name !== '?' ? 'winner' : ''}`}>
          <div className="dice-content">
            {displayedFriend.face && (
              <img
                src={displayedFriend.face}
                alt={displayedFriend.name}
                className="friend-face"
              />
            )}
            <div className="friend-name">{displayedFriend.name}</div>
          </div>
        </div>

        <button
          className="roll-button"
          onClick={handleRoll}
          disabled={isRolling}
        >
          {isRolling ? 'Rolling...' : 'ROLL 🎲'}
        </button>

        <div className="friends-list">
          {friends.map((friend, index) => (
            <span key={index} className="friend-tag">
              <img src={friend.face} alt={friend.name} className="friend-face-small" />
              {friend.name}
            </span>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
