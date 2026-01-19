
 
import Custom from "./modules/customs/customs";
import Header from "./modules/header/header";
import Hero from "./modules/hero/hero"
import Products from "./modules/products/products";




function App() {
  return (<>
     <Header/>
     <main>
     <Hero/>
     <Products/>
     <Custom/>
    
     </main>
    
  </>);
}

export default App;