import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      {/* Frozen / Fixed White Background with Organic Aqua Blobs */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none bg-white overflow-hidden"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="blobLeft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6ed4e3" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#d9f4f8" stopOpacity="0.7" />
            </linearGradient>

            <linearGradient id="blobTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8be0ec" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#e5f8fb" stopOpacity="0.65" />
            </linearGradient>

            <linearGradient id="blobCenter" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9ce6f0" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#77d6e4" stopOpacity="0.4" />
            </linearGradient>

            <linearGradient id="blobBottomRight" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4ec2d6" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#b9ecf4" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Left Sweeping Shape */}
          <path
            d="M0,40 C110,90 135,230 220,340 C310,455 215,595 0,660 L0,40 Z"
            fill="url(#blobLeft)"
          />

          {/* Top Center Soft Curve */}
          <path
            d="M360,0 C420,130 560,210 730,190 C900,170 970,80 1010,0 L360,0 Z"
            fill="url(#blobTop)"
          />

          {/* Center Soft Floating Blob */}
          <path
            d="M540,390 C610,320 790,325 875,415 C955,500 940,655 815,710 C680,770 500,720 475,585 C455,485 485,445 540,390 Z"
            fill="url(#blobCenter)"
          />

          {/* Bottom Right Sweeping Shape */}
          <path
            d="M1440,540 C1340,570 1270,655 1225,755 C1195,820 1165,865 1130,900 L1440,900 L1440,540 Z"
            fill="url(#blobBottomRight)"
          />
        </svg>
      </div>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}