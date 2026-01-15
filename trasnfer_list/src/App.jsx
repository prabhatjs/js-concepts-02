
import './App.css'
import TransferList from './components/TransferList'
import {items} from '../src/assets/Data'
function App() {


  return (
    <>
      <TransferList listdata={items}/>
    </>
  )
}

export default App
