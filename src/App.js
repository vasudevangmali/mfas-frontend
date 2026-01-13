import { useState } from "react";
import MFATable from "./components/MFATable";
import GenerateOTPModal from "./components/GenerateOTPModal";
import VerifyOTPModal from "./components/VerifyOTPModal";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [showGenerate, setShowGenerate] = useState(false);
  const [verifyRecord, setVerifyRecord] = useState(null);

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>Multi-Factor Authentication System</h1>

        <button
          className="primary-btn"
          onClick={() => setShowGenerate(true)}
        >
          Generate OTP
        </button>
      </div>

      <MFATable onVerify={(rec) => setVerifyRecord(rec)} />

      {showGenerate && (
        <GenerateOTPModal
          onClose={() => setShowGenerate(false)}
          onSuccess={() => window.location.reload()}
        />
      )}

      {verifyRecord && (
        <VerifyOTPModal
          record={verifyRecord}
          onClose={() => setVerifyRecord(null)}
          onSuccess={() => window.location.reload()}
        />
      )}

      <ToastContainer />
    </div>
  );
}

export default App;
