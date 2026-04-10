import { useState } from 'react'
import './App.css'
import searchIcon from './assets/search.svg'
import moreIcon from './assets/more.svg'

function App() {
  return (
    <>
      <header>
        <button>DudeShape</button>
        <button>Home</button>
        <button>Features</button>
        <button>Contact</button>
        <button>
          <img src={searchIcon} alt="Search" />
        </button>
        <button>
          <img src={moreIcon} alt="More" />
        </button>
      </header>
      <main>
        <h1>DudeShape</h1>
        <p>DudeShape is a platform for creating and sharing shapes.</p>
      </main>
      <footer>
        
      </footer>
    </>
  )
}

export default App
