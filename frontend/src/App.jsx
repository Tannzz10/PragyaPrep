
import { Header } from "./Components/Navbar";
import { Slider } from "./Components/slider";
import { Home } from "./Components/home";
import { About } from "./Components/about";
import { Topics } from "./Components/topics";
import { Footer } from "./Components/footer";
const App=()=>{
 return(
  <>
  <Header/>
  <Slider/>
  <Home/>
  <About/>
  <Topics/>
  <Footer/>
  
  </>
 )
}
export default App;