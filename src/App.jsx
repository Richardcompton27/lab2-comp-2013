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
      
      <Resorts image="src\assets\images\1.jpg" hotelName="Gilli Air Hotel" location="Indonesia" Newrating="4.8" price="$589/night"/>  
      <Resorts image="src\assets\images\2.jpg" hotelName="Hilton Resort" location="Syechelles" Newrating="4.2" price="$629/night"/>
      <Resorts image="src\assets\images\3.jpg" hotelName="Goa Resort" location="Us Virgin Islands" Newrating="3.5" price="$485/night"/>
      <Resorts image="src\assets\images\4.jpg" hotelName="Kuredu Resort" location="Bohomas" Newrating="4.1" price="$729/night"/>
      <Resorts image="src\assets\images\5.jpg" hotelName="Trou D'eau Douce" location="Mauritius" Newrating="4.9" price="$877/night"/>
      <Resorts image="src\assets\images\6.jpg" hotelName="Staniel Clay Hotel" location="Bermuda" Newrating="3.2" price="$365/night"/>
      </div>
    </>
  )
}

export default App
