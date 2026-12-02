import Header from "./components/Header"
import TodoEditor from "./components/MovieEditor"
import TodoList from "./components/MovieList"
import './App.css'




function App() {



  return (
    <div className="App">
      <Header />
      <TodoEditor  />
      <TodoList />
    </div>
  )
}

export default App
