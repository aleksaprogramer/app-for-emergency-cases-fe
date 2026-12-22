import { Routes, Route } from "react-router"
import MainLayout from "./layouts/MainLayout"
import Map from "./pages/Map"
import Communication from "./pages/Communication"
import Guide from "./pages/Guide"

function App() {

  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Map />} />
          <Route path="/communication" element={<Communication />} />
          <Route path="/guide" element={<Guide />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
