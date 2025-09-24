//Richard compton
//lab 2
import './App.css'
import Resorts from "./Components/Output"
function App() {


  return (
    <>
      <h1>Resorts lite</h1>
      <hr></hr>
      <div id="mainBody">
      
      <Resorts image="src\assets\images\1.jpg" name="Indonesia" Newrating="4.8" price="$589/night"/>  
      <Resorts image="src\assets\images\2.jpg" name="Syechelles" Newrating="4.2" price="$629/night"/>
      <Resorts image="src\assets\images\3.jpg" name="Us Virgin Islands" Newrating="3.5" price="$485/night"/>
      <Resorts image="src\assets\images\4.jpg" name="Bohomas" Newrating="4.1" price="$729/night"/>
      <Resorts image="src\assets\images\5.jpg" name="Mauritius" Newrating="4.9" price="$877/night"/>
      <Resorts image="src\assets\images\6.jpg" name="Bermuda" Newrating="3.2" price="$365/night"/>
      </div>
    </>
  )
}

export default App
