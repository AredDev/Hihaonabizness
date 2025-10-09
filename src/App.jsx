import Footer from "./components/Footer";
import NavBar from "./components/Nav";
import Router from "./Routes/Route";



const App = () => {
  return(
    <div className="overflow-x-hidden">
      <NavBar />
        <Router />
      <Footer/>
    </div>
  )
}

export default App;