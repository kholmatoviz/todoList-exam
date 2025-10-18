import React from "react"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import AddTodo from "./components/AddTodo"
import TodoList from "./components/TodoList"

function App() {
  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <main className="grow mb-5">
        <AddTodo />
        <TodoList />
      </main>
      <Footer />
    </div>
  )
}

export default App