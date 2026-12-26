import { Routes, Route } from "react-router"
import MainLayout from "./layouts/MainLayout"
import Map from "./pages/Map"
import Communication from "./pages/Communication"
import Guide from "./pages/Guide"
import Register from "./pages/Register"
import Login from "./pages/Login"
import GuestRoute from "./routes/GuestRoute"

function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Map />} />
          <Route path="/communication" element={<Communication />} />
          <Route path="/guide" element={<Guide />} />
        </Route>

        <Route element={<GuestRoute />}>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
