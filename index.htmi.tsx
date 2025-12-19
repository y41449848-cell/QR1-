import React, { useState, useRef, useEffect } from 'react';
import { Camera, Lock, Unlock, Eye, EyeOff, CheckCircle, XCircle, Scan } from 'lucide-react';

const QRScannerApp = () => {
  const [mode, setMode] = useState('splash'); // splash, scanner, scanning, password, result
  const [scannedQR, setScannedQR] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [qrContent, setQrContent] = useState('');
  const [error, setError] = useState('');
  const [accessGranted, setAccessGranted] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const CORRECT_PASSWORD = '1971@2011';

  // Show splash screen for 2.5 seconds
  useEffect(() => {
    if (mode === 'splash') {
      const timer = setTimeout(() => {
        setMode('scanner');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [mode]);

  // Camera activation simulation
  const startCamera = async () => {
    setCameraActive(true);
    setMode('scanning');
    setError('');
    
    // Simulate camera initialization
    setTimeout(() => {
      // In real Android app, this would start actual camera feed
      console.log('Camera activated');
    }, 500);
  };

  const stopCamera = () => {
    setCameraActive(false);
    setMode('scanner');
  };

  // Simulate QR detection with automatic password check
  const simulateQRDetection = () => {
    // Simulate detecting a QR code through camera
    const detectedQRData = "Sample QR Code Content - This could be a URL, text message, contact info, or any encoded data.";
    setScannedQR(detectedQRData);
    setCameraActive(false);
    
    // Show password prompt immediately after detection
    setMode('password');
    setError('QR Code detected! Password required to unlock.');
  };

  const handleUnlock = () => {
    if (password !== CORRECT_PASSWORD) {
      setError('Incorrect password! Access denied.');
      setAccessGranted(false);
      setQrContent('');
      return;
    }

    // Password is correct - grant access
    setAccessGranted(true);
    setQrContent(scannedQR);
    setError('');
    setMode('result');
  };

  const resetScanner = () => {
    setMode('scanner');
    setScannedQR('');
    setPassword('');
    setQrContent('');
    setError('');
    setAccessGranted(false);
    setShowPassword(false);
    setCameraActive(false);
  };

  // Splash Screen
  if (mode === 'splash') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-400 via-sky-500 to-yellow-400 flex items-center justify-center p-4">
        <div className="text-center animate-pulse">
          <div className="bg-white rounded-full p-8 inline-block shadow-2xl mb-6">
            <Lock className="w-24 h-24 text-sky-500" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-3" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
            Al-Warka Private Schools
          </h1>
          <p className="text-2xl text-yellow-100 font-semibold">Secure QR Scanner</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 via-sky-500 to-yellow-400 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-500 to-yellow-400 p-6 text-white">
          <div className="flex items-center justify-center gap-3">
            <Lock className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Al-Warka Private Schools</h1>
          </div>
          <p className="text-center text-white text-sm mt-2 font-semibold">Secure QR Code Scanner</p>
        </div>

        {/* Content Area */}
        <div className="p-6">
          
          {/* Scanner Home Screen */}
          {mode === 'scanner' && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">QR Code Scanner</h2>
                <p className="text-gray-600 text-sm">Tap to activate camera and scan</p>
              </div>

              <div className="bg-gradient-to-br from-sky-50 to-yellow-50 border-4 border-sky-400 rounded-2xl p-12 text-center relative">
                <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-sky-500 rounded-tl-lg"></div>
                <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-sky-500 rounded-tr-lg"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-sky-500 rounded-bl-lg"></div>
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-sky-500 rounded-br-lg"></div>
                
                <Camera className="w-20 h-20 text-sky-500 mx-auto mb-4" />
                
                <button
                  onClick={startCamera}
                  className="bg-gradient-to-r from-sky-500 to-sky-600 text-white px-8 py-4 rounded-xl hover:from-sky-600 hover:to-sky-700 transition-all font-semibold shadow-lg text-lg"
                >
                  Activate Camera
                </button>
              </div>

              <div className="bg-sky-50 border-2 border-sky-300 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Lock className="w-6 h-6 text-sky-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-sky-900 mb-1">Password Protected Scanning</h3>
                    <p className="text-sm text-sky-700">When a QR code is detected, you must enter password <span className="font-mono font-bold">1971@2011</span> to unlock and view its content.</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4">
                <h3 className="font-semibold text-yellow-900 mb-2 flex items-center gap-2">
                  <Scan className="w-5 h-5" />
                  How it works:
                </h3>
                <ol className="text-sm text-yellow-800 space-y-1 list-decimal list-inside">
                  <li>Activate camera</li>
                  <li>Point at QR code</li>
                  <li>System detects QR automatically</li>
                  <li>Enter password to unlock</li>
                  <li>View content if correct</li>
                </ol>
              </div>
            </div>
          )}

          {/* Active Camera Scanning */}
          {mode === 'scanning' && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Scanning...</h2>
                <p className="text-gray-600 text-sm">Point camera at QR code</p>
              </div>

              {/* Camera Viewfinder */}
              <div className="relative bg-black rounded-2xl overflow-hidden" style={{ aspectRatio: '3/4' }}>
                {/* Simulated camera feed */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="text-center">
                    <Camera className="w-24 h-24 text-gray-600 mx-auto mb-4 animate-pulse" />
                    <p className="text-gray-400 text-sm">Camera Active</p>
                  </div>
                </div>
                
                {/* Scanning frame overlay */}
                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <div className="relative w-full h-64 border-4 border-yellow-400 rounded-2xl">
                    <div className="absolute top-0 left-0 w-12 h-12 border-t-8 border-l-8 border-yellow-400 rounded-tl-2xl"></div>
                    <div className="absolute top-0 right-0 w-12 h-12 border-t-8 border-r-8 border-yellow-400 rounded-tr-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-12 h-12 border-b-8 border-l-8 border-yellow-400 rounded-bl-2xl"></div>
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-b-8 border-r-8 border-yellow-400 rounded-br-2xl"></div>
                    
                    {/* Scanning line animation */}
                    <div className="absolute inset-0 overflow-hidden">
                      <div className="w-full h-1 bg-yellow-400 shadow-lg animate-pulse" style={{
                        animation: 'scan 2s ease-in-out infinite',
                        boxShadow: '0 0 10px rgba(250, 204, 21, 0.8)'
                      }}></div>
                    </div>
                  </div>
                </div>

                {/* Instruction overlay */}
                <div className="absolute bottom-4 left-0 right-0 text-center">
                  <div className="bg-black bg-opacity-70 inline-block px-6 py-3 rounded-full">
                    <p className="text-white text-sm font-semibold">Position QR code in frame</p>
                  </div>
                </div>
              </div>

              <button
                onClick={simulateQRDetection}
                className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-4 rounded-xl hover:from-yellow-600 hover:to-yellow-700 transition-all font-semibold shadow-lg text-lg"
              >
                Simulate QR Detection
              </button>

              <button
                onClick={stopCamera}
                className="w-full bg-gray-500 text-white py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all"
              >
                Cancel Scanning
              </button>

              <style jsx>{`
                @keyframes scan {
                  0%, 100% { transform: translateY(0); }
                  50% { transform: translateY(250px); }
                }
              `}</style>
            </div>
          )}

          {/* Password Entry Screen */}
          {mode === 'password' && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="bg-sky-100 rounded-full p-4 inline-block mb-4 animate-bounce">
                  <Scan className="w-12 h-12 text-sky-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">QR Code Detected!</h2>
                <p className="text-gray-600 text-sm">Enter password to unlock content</p>
              </div>

              <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 text-center">
                <Lock className="w-10 h-10 text-yellow-600 mx-auto mb-2" />
                <p className="text-yellow-800 font-semibold text-lg">Password Required</p>
                <p className="text-yellow-700 text-sm mt-1">Content is locked and protected</p>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-700">
                  Enter Unlock Password:
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full p-4 pr-12 border-2 border-sky-300 rounded-xl focus:border-sky-500 focus:outline-none text-lg"
                    onKeyPress={(e) => e.key === 'Enter' && handleUnlock()}
                    autoFocus
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                  </button>
                </div>
                <p className="text-xs text-gray-500 text-center">Required format: 1971@2011</p>
              </div>

              {error && (
                <div className="bg-red-50 border-2 border-red-400 text-red-800 px-4 py-3 rounded-xl flex items-center gap-3 animate-pulse">
                  <XCircle className="w-6 h-6 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">{error}</p>
                    <p className="text-sm">Please try again with the correct password.</p>
                  </div>
                </div>
              )}

              <button
                onClick={handleUnlock}
                className="w-full bg-gradient-to-r from-sky-500 to-sky-600 text-white py-4 rounded-xl font-semibold hover:from-sky-600 hover:to-sky-700 transition-all shadow-lg text-lg flex items-center justify-center gap-2"
              >
                <Unlock className="w-6 h-6" />
                Unlock QR Code
              </button>

              <button
                onClick={resetScanner}
                className="w-full bg-gray-500 text-white py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all"
              >
                Cancel & Scan Another
              </button>
            </div>
          )}

          {/* Result Screen */}
          {mode === 'result' && (
            <div className="space-y-6">
              {accessGranted ? (
                <>
                  <div className="text-center">
                    <div className="bg-green-100 rounded-full p-4 inline-block mb-4 animate-bounce">
                      <Unlock className="w-12 h-12 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-green-800 mb-2">Access Granted!</h2>
                    <p className="text-gray-600 text-sm">Password accepted - Content unlocked</p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-sky-50 border-2 border-green-400 rounded-xl p-6">
                    <h3 className="font-semibold text-green-900 mb-3 flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      QR Code Content:
                    </h3>
                    <div className="bg-white p-4 rounded-lg border border-green-300 min-h-24">
                      <p className="text-gray-800 whitespace-pre-wrap break-words text-lg">{qrContent}</p>
                    </div>
                  </div>

                  <div className="bg-sky-50 border-2 border-sky-300 rounded-lg p-4 text-center">
                    <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <p className="text-sm text-sky-800 font-semibold">Successfully unlocked with password 1971@2011</p>
                  </div>

                  <button
                    onClick={resetScanner}
                    className="w-full bg-gradient-to-r from-sky-500 to-sky-600 text-white py-4 rounded-xl font-semibold hover:from-sky-600 hover:to-sky-700 transition-all shadow-lg text-lg"
                  >
                    Scan Another QR Code
                  </button>
                </>
              ) : (
                <>
                  <div className="text-center">
                    <div className="bg-red-100 rounded-full p-4 inline-block mb-4">
                      <XCircle className="w-12 h-12 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-red-800 mb-2">Access Denied</h2>
                    <p className="text-gray-600 text-sm">Incorrect password entered</p>
                  </div>

                  <button
                    onClick={resetScanner}
                    className="w-full bg-gradient-to-r from-sky-500 to-sky-600 text-white py-4 rounded-xl font-semibold hover:from-sky-600 hover:to-sky-700 transition-all shadow-lg"
                  >
                    Try Again
                  </button>
                </>
              )}
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
};

export default QRScannerApp;