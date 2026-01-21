import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div classname="app">
      <img src="https://imgs.search.brave.com/8d1Ijkt21OBxD5LOp2DTLOL8aDQ4neZM09iQEQAUnvU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9paDEu/cmVkYnViYmxlLm5l/dC9pbWFnZS41NDE2/MDYwNzAuNzQxNC9m/cG9zdGVyLHNtYWxs/LHdhbGxfdGV4dHVy/ZSxzcXVhcmVfcHJv/ZHVjdCw2MDB4NjAw/LmpwZw" alt="" 
      onClick={() => setCount(count + 1) }
      />
      <p>Clicks: {count}</p>
    </div>
  )

 
}
export default App
