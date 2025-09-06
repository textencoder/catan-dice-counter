import './App.css'
import Display from './components/Display'
import ButtonContainer from './components/ButtonContainer'

function App() {

  return (
    <>
    <Display />
    <ButtonContainer />
    <div style={{height: "15%", backgroundColor: "white", display: "grid", placeItems: "center"}}>
      <button style={{width: "90%", height: "75%", cursor: "pointer"}}>
        End Game
      </button>
    </div>
    </>
  )
}

export default App
