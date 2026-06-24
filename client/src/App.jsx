import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import UploadKhutbah from './pages/UploadKhutbah';
import Khutbahs from './pages/Khutbahs';
import { Nav } from './components/Navbar.jsx'
// import { SideBar } from './components/Sidebar.jsx';
import BackButton from './components/BackButton.jsx';
import KhutbahDetails from './pages/KhutbahDetails.jsx';

function App() {
  return (
    <BrowserRouter>
    <Nav />
      <BackButton />

    {/* <SideBar /> */}

      <Routes>
        

        <Route path="/" element={<Home />} />

        <Route
          path="/upload-audio"
          element={<UploadKhutbah />}
        />

        <Route
          path="/khutbahs"
          element={<Khutbahs />}
        />

        <Route path="/khutbahs/:id" element={<KhutbahDetails />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;