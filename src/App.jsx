import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePages from "./pages/HomePages";
import AboutPage from "./pages/AboutPage";
import ContactsPge from "./pages/ContactsPge";
import NotFoundPage from "./pages/NotFoundPage";
import Header from "./components/Header/Header";


function App() {
 
  return (
    <BrowserRouter>
    <Header/>

    <Routes>
      <Route path='/' element={<HomePages />}/>
      <Route path='/about' element={<AboutPage />} />
      <Route path='/contacts' element={<ContactsPge />} />


       <Route path='*' element={<NotFoundPage />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;
