import { Routes, Route } from "react-router"
import MainLayout from "./layouts/MainLayout"
import Map from "./pages/Map"
import Communication from "./pages/Communication"
import Guide from "./pages/Guide"
import Register from "./pages/Register"
import Login from "./pages/Login"

function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Map />} />
          <Route path="/communication" element={<Communication />} />
          <Route path="/guide" element={<Guide />} />
        </Route>

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  )
}

export default App
