import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HomePage from "./pages/HomePage";
import CaesarCipherPage from "./pages/classical/CaesarCipherPage";
import { MonoalphabeticCipherPage } from "./pages/classical/MonoalphabeticCipherPage";
import { TranspositionCipherPage } from "./pages/classical/TranspositionCipherPage";
import { DESPage } from "./pages/symmetric/DESPage";
import { AESPage } from "./pages/symmetric/AESPage";
import { RSAPage } from "./pages/publickey/RSAPage";
import { ECCPage } from "./pages/publickey/ECCPage";
import { DigitalSignaturesPage } from "./pages/other/DigitalSignaturesPage";
import { MD5Page } from "./pages/hashfunctions/MD5Page";
import { SHA2Page } from "./pages/hashfunctions/SHA2Page";
import { SHA3Page } from "./pages/hashfunctions/SHA3Page";
import { DiffieHellmanPage } from "./pages/keyexchange/DiffieHellmanPage";


import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap CSS
import "./App.css"; // Custom CSS

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <Navbar />
        <main className="flex-grow-1 container mt-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            {/* Classical Ciphers */}
            <Route path="/classical/caesar" element={<CaesarCipherPage />} />
            <Route
              path="/classical/monoalphabetic"
              element={<MonoalphabeticCipherPage />}
            />
            <Route
              path="/classical/transposition"
              element={<TranspositionCipherPage />}
            />
            {/* Modern Symmetric Key Encryption */}
            <Route path="/symmetric/des" element={<DESPage />} />
            <Route path="/symmetric/aes" element={<AESPage />} />
            {/* Public Key Cryptography */}
            <Route path="/publickey/rsa" element={<RSAPage />} />
            <Route path="/publickey/ecc" element={<ECCPage />} />
            {/* Digital Signatures and Certificates */}
            <Route
              path="/others/digital-signatures"
              element={<DigitalSignaturesPage />}
            />
            {/* Hash Functions */}
            <Route path="/hash/md5" element={<MD5Page />} />
            <Route path="/hash/sha2" element={<SHA2Page />} />
            <Route path="/hash/sha3" element={<SHA3Page />} />
            {/* Key Exchange Protocols */}
            <Route
              path="/keyexchange/diffie-hellman"
              element={<DiffieHellmanPage />}
            />
            {/* Add more routes as you develop more pages */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
