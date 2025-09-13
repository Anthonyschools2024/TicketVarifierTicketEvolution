import React, { useState, useEffect, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getDatabase, ref, onValue, set, serverTimestamp, runTransaction } from 'firebase/database';

// --- IMPORTANT: PASTE YOUR FIREBASE CONFIGURATION HERE ---
// This is the most common reason the app fails to render.
// Replace the empty {} with the config object from your Firebase project settings.
const firebaseConfig = JSON.parse(typeof __firebase_config !== 'undefined' ? __firebase_config : '{}');

// --- Helper Icon Components ---
const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-green-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const ExclamationCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-yellow-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const XCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-red-500 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const QrCodeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 1V4m-6 5v1m6.002 1.001V11m5.998-.001V10m-5.998 5v1m-6-1v1m-2-5h1m1 0h1m-1 6h1m-1-2h1m-4 2h1m-1-2h1m6-4h1m-4 0h1m-1-2h1m-1-2h1M4 8h1v1H4V8zm2 0h1v1H6V8zm2 0h1v1H8V8zm-2 4h1v1H6v-1zm2 0h1v1H8v-1zm-2 4h1v1H6v-1zm2 0h1v1H8v-1zM4 4h1v1H4V4zm2 0h1v1H6V4zm2 0h1v1H8V4zm2 0h1v1h-1V4zm2 0h1v1h-1V4zm2 0h1v1h-1V4zm2 4h1v1h-1V8zm0 2h1v1h-1v-1zm0 2h1v1h-1v-1zm0 2h1v1h-1v-1z" />
    </svg>
);


// --- Main App Component ---
export default function App() {
    // --- State Variables ---
    const [status, setStatus] = useState('idle'); // idle, scanning, verifying, result
    const [result, setResult] = useState({ type: '', message: '' });
    const [newTicketId, setNewTicketId] = useState('');
    const [tickets, setTickets] = useState([]);
    
    // Firebase state
    const [db, setDb] = useState(null);
    const [userId, setUserId] = useState(null);
    const [isFirebaseReady, setIsFirebaseReady] = useState(false);

    const html5QrCodeRef = useRef(null);
    const readerId = "qr-reader";
    
    // Sanitize the appId to remove invalid characters for Firebase paths
    const appId = (typeof __app_id !== 'undefined' ? __app_id : 'battle-of-the-bands-ticket').replace(/[.#$\[\]]/g, '_');
    const ticketsPath = `events/${appId}/tickets`;

    // --- Effects ---

    // Effect to load the QR scanner script from a CDN
    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js';
        script.async = true;
        script.onload = () => console.log('html5-qrcode script loaded.');
        document.body.appendChild(script);
        return () => { document.body.removeChild(script); };
    }, []);

    // Effect for Firebase Initialization and Authentication
    useEffect(() => {
        if (Object.keys(firebaseConfig).length === 0) {
             console.error("Firebase config is missing or empty. The app cannot connect to the database. Please add your config object at the top of the file.");
             setStatus('error');
             setResult({ type: 'error', message: 'Firebase configuration is missing.' });
             return;
        }

        try {
            const app = initializeApp(firebaseConfig);
            const auth = getAuth(app);
            const rtdb = getDatabase(app);
            setDb(rtdb);

            onAuthStateChanged(auth, async (user) => {
                if (user) {
                    setUserId(user.uid);
                    setIsFirebaseReady(true);
                } else {
                    try {
                        const token = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
                        if (token) {
                            await signInWithCustomToken(auth, token);
                        } else {
                            await signInAnonymously(auth);
                        }
                    } catch (error) {
                        console.error("Authentication error:", error);
                    }
                }
            });
        } catch (error) {
            console.error("Firebase initialization failed:", error);
            setStatus('error');
            setResult({ type: 'error', message: 'Firebase initialization failed.' });
        }
    }, []);

    // Effect to fetch tickets from Realtime Database and listen for updates
    useEffect(() => {
        if (!isFirebaseReady || !db) return;
        
        const ticketsRef = ref(db, ticketsPath);

        const unsubscribe = onValue(ticketsRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const ticketsData = Object.keys(data).map(key => ({
                    id: key,
                    ...data[key]
                }));
                ticketsData.sort((a, b) => b.createdAt - a.createdAt);
                setTickets(ticketsData);
            } else {
                setTickets([]);
            }
        }, (error) => {
            console.error("Error fetching tickets from RTDB:", error);
        });

        return () => unsubscribe();
    }, [isFirebaseReady, db, ticketsPath]);


    // --- Core Functions ---

    const handleStartScan = async () => {
        if (!window.Html5Qrcode) {
            alert('QR Code scanning library not loaded yet. Please wait a moment.');
            return;
        }
        setStatus('scanning');
        const qrCodeScanner = new window.Html5Qrcode(readerId);
        html5QrCodeRef.current = qrCodeScanner;
        const qrCodeSuccessCallback = (decodedText, decodedResult) => {
            handleStopScan();
            verifyTicket(decodedText);
        };
        const config = { fps: 10, qrbox: { width: 250, height: 250 } };
        try {
            await qrCodeScanner.start({ facingMode: "environment" }, config, qrCodeSuccessCallback);
        } catch (err) {
            console.error("Error starting QR scanner:", err);
            setStatus('idle');
            setResult({type: 'error', message: 'Could not start camera.'})
        }
    };
    
    const handleStopScan = () => {
        if (html5QrCodeRef.current?.isScanning) {
            html5QrCodeRef.current.stop().catch(err => console.error("Failed to stop QR scanner.", err));
        }
        setStatus('idle');
    };

    const verifyTicket = async (ticketId) => {
        if (!db) return;
        setStatus('verifying');
        
        const ticketRef = ref(db, `${ticketsPath}/${ticketId}`);

        try {
            const { committed } = await runTransaction(ticketRef, (currentData) => {
                if (currentData === null) return; 
                if (currentData.verified) return; 
                return { 
                    ...currentData,
                    verified: true,
                    verifiedAt: serverTimestamp(),
                    verifiedBy: userId 
                };
            });

            if (!committed) {
                const ticket = tickets.find(t => t.id === ticketId);
                 if (!ticket) {
                    setResult({ type: 'error', message: 'Invalid Ticket. Not found in database.' });
                } else if (ticket.verified) {
                    setResult({ type: 'warning', message: 'This ticket has already been scanned.' });
                }
            } else {
                 setResult({ type: 'success', message: `Ticket ${ticketId} Verified!` });
            }
        } catch (error) {
            console.error("Verification transaction failed: ", error);
            setResult({ type: 'error', message: 'Verification failed. Please try again.' });
        } finally {
            setStatus('result');
        }
    };

    const handleAddTicket = async (e) => {
        e.preventDefault();
        const newId = newTicketId.trim();
        if (!db || !newId) return;

        const ticketRef = ref(db, `${ticketsPath}/${newId}`);
        try {
            await set(ticketRef, {
                createdAt: serverTimestamp(),
                verified: false,
                verifiedAt: null,
                verifiedBy: null
            });
            setNewTicketId('');
        } catch (error) {
            console.error("Error adding new ticket:", error);
        }
    };
    
    const resetScanner = () => {
        setStatus('idle');
        setResult({ type: '', message: '' });
    }

    // --- Render Functions ---
    
    const renderContent = () => {
        if (status === 'error') return renderResultState();
        if (!isFirebaseReady) {
            return (
                <div className="text-center p-8">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-lg font-semibold text-gray-600">Connecting to Database...</p>
                </div>
            );
        }
        
        switch (status) {
            case 'scanning': return renderScanningState();
            case 'verifying': return renderVerifyingState();
            case 'result': return renderResultState();
            case 'idle':
            default: return renderIdleState();
        }
    };
    

    const renderIdleState = () => (
        <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">Ready to Verify Tickets</h2>
            <p className="text-gray-500 mb-8">Press the button below to start your camera.</p>
            <button
                onClick={handleStartScan}
                className="w-full bg-blue-600 text-white font-bold py-4 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center text-lg shadow-lg"
            >
                <QrCodeIcon />
                Start Scanning
            </button>
        </div>
    );

    const renderScanningState = () => (
        <div>
            <div id={readerId} className="w-full border-4 border-gray-300 rounded-lg overflow-hidden shadow-inner"></div>
            <button
                onClick={handleStopScan}
                className="mt-4 w-full bg-gray-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-300 transition duration-300"
            >
                Cancel
            </button>
        </div>
    );
    
    const renderVerifyingState = () => (
        <div className="text-center p-8">
             <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
             <p className="mt-4 text-lg font-semibold text-gray-600">Verifying...</p>
        </div>
    );

    const renderResultState = () => {
        const resultStyles = {
            success: { icon: <CheckCircleIcon />, text: 'text-green-700', bg: 'bg-green-100' },
            warning: { icon: <ExclamationCircleIcon />, text: 'text-yellow-700', bg: 'bg-yellow-100' },
            error: { icon: <XCircleIcon />, text: 'text-red-700', bg: 'bg-red-100' },
        };
        const style = resultStyles[result.type] || { icon: null, text: 'text-gray-700', bg: 'bg-gray-100' };

        return (
            <div className={`text-center p-6 rounded-lg ${style.bg} shadow-md`}>
                {style.icon}
                <p className={`mt-4 text-2xl font-bold ${style.text}`}>{result.message}</p>
                <button
                    onClick={resetScanner}
                    className="mt-8 w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition duration-300"
                >
                    Scan Another Ticket
                </button>
            </div>
        );
    };
    
    const renderAdminPanel = () => {
        if (!isFirebaseReady) return null;
        
        return (
            <div className="mt-10 p-6 bg-gray-50 border border-gray-200 rounded-lg">
                <h3 className="font-bold text-lg text-gray-800 mb-4">Admin: Add & View Tickets</h3>
                <form onSubmit={handleAddTicket} className="flex flex-col sm:flex-row gap-2 mb-6">
                    <input
                        type="text"
                        value={newTicketId}
                        onChange={(e) => setNewTicketId(e.target.value)}
                        placeholder="Enter new Ticket ID (e.g., TICKET-123)"
                        className="flex-grow p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                        required
                    />
                    <button type="submit" className="bg-indigo-600 text-white font-semibold py-3 px-5 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition">
                        Add Ticket
                    </button>
                </form>
                <div className="max-h-60 overflow-y-auto pr-2">
                    <h4 className="font-semibold text-gray-700 mb-2">Existing Tickets ({tickets.length})</h4>
                    <ul className="space-y-2">
                        {tickets.map(ticket => (
                             <li key={ticket.id} className={`p-3 rounded-md flex justify-between items-center text-sm ${ticket.verified ? 'bg-green-100 text-gray-500 line-through' : 'bg-white shadow-sm'}`}>
                                <span className="font-mono">{ticket.id}</span>
                                <span className={`font-bold text-xs py-1 px-2 rounded-full ${ticket.verified ? 'bg-green-200 text-green-800' : 'bg-blue-200 text-blue-800'}`}>
                                    {ticket.verified ? 'VERIFIED' : 'ACTIVE'}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        );
    };
    
    return (
        <div className="bg-gray-100 min-h-screen font-sans flex items-center justify-center p-4">
            <main className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8">
                <div className="flex flex-col items-center text-center mb-6">
                     <h1 className="text-3xl font-bold text-gray-900">Ticket Verifier</h1>
                     <p className="text-gray-500 mt-1">Scan a ticket's QR code to validate.</p>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300 min-h-[200px] flex items-center justify-center">
                   {renderContent()}
                </div>

                {status !== 'scanning' && renderAdminPanel()}
            </main>
        </div>
    );
}
