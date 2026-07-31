import './App.css'
import { useState } from 'react'
import Welcome from './commponents/Welcome'
import Home from './commponents/Home'
import PageFlip from './commponents/PageFlip'

function App() {
  const [opened, setOpened] = useState(false)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')

  const openBook = () => {
    setDirection('forward')
    setOpened(true)
  }

  const backToCover = () => {
    setDirection('back')
    setOpened(false)
  }

  return (
    <PageFlip pageKey={opened ? 'letter' : 'cover'} direction={direction}>
      {opened ? <Home onBackToCover={backToCover} /> : <Welcome onOpen={openBook} />}
    </PageFlip>
  )
}

export default App
