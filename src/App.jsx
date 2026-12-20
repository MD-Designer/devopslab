import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import Navbar from "./components/Navbar"
import NotFound from "./components/NotFound"
import HotelSearch from "./pages/HotelSearch"
import HotelDetails from "./pages/HotelDetails"

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />}/>
        <Route path="/hotels/search" element={<HotelSearch />}/>
        <Route path="/hotels/:id" element={<HotelDetails />}/>
        <Route path="*" element={<NotFound />}/>
      </Routes>
    </div>
  )
}

export default App