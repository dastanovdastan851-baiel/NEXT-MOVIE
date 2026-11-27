import Hero from "./components/Hero/Hero"
import Header from "./components/layout/Header/Header"
import './App.css'

function App() {
  return <div className="APP">
    <div className="mainCountent">
      <Header/>
      <Hero/>
    </div>
  </div>
}

export default App