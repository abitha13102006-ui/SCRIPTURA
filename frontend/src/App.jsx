import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Presentation from "./pages/Presentation";
import Reading from "./pages/Reading/Reading";
import Favorites from "./pages/Favorites";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import MyEbenezers from "./pages/MyEbenezers/MyEbenezers";
import EbenezerDetails from "./pages/MyEbenezers/EbenezerDetails";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/presentation" element={<Presentation />} />
        <Route path="/reading" element={<Reading />} />
        <Route path="/favorites"element={ <ProtectedRoute> <Favorites /> </ProtectedRoute> }/>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/my-ebenezers"element={<MyEbenezers/>}/>
        <Route path="/my-ebenezers/:id"element={<EbenezerDetails />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;