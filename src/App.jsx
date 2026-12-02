import Header from "./components/Header"
import MovieEditor from "./components/MovieEditor"
import MovieList from "./components/MovieList"
import './App.css'




function App() {



  return (
    <div className="App">
      <Header />
      <MovieEditor  />
      <MovieList />
    </div>
  )
}

export default App
