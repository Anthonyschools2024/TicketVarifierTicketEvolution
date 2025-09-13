import { useState, useEffect, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, set, get, onValue } from 'firebase/database';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';

// QR Code scanning library
import QrScanner from 'qr-scanner';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCtyPyawhTIFy2lQK4nuhuPdFACnsamgeY",
  authDomain: "battle-of-the-bands-ticket.firebaseapp.com",
  databaseURL: "https://battle-of-the-bands-ticket-default-rtdb.firebaseio.com",
  projectId: "battle-of-the-bands-ticket",
  storageBucket: "battle-of-the-bands-ticket.firebasestorage.app",
  messagingSenderId: "328118368890",
  appId: "1:328118368890:web:6c801a11e3221ecd1b59c3",
  measurementId: "G-H8QP6641VY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);

// --- Helper Icon Components ---
const Icon = ({ path, className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d={path} clipRule="evenodd" />
    </svg>
);

const CheckCircleIcon = () => <Icon path="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" className="h-24 w-24 text-green-400" />;
const ExclamationCircleIcon = () => <Icon path="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 011.06 0l.97.97a.75.75 0 010 1.06l-.97.97a.75.75 0 11-1.06-1.06l.97-.97-.97-.97a.75.75 0 010-1.06zm1.06 4.28a.75.75 0 100 1.5.75.75 0 000-1.5z" className="h-24 w-24 text-red-400" />;
const XCircleIcon = () => <Icon path="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" className="h-24 w-24 text-yellow-400" />;


function App() {
    const [viewMode, setViewMode] = useState('scanner'); // 'scanner' or 'admin'
    const [message, setMessage] = useState('Awaiting Scan...');
    const [status, setStatus] = useState('idle'); // idle, success, error, warning
    const [isScannerActive, setIsScannerActive] = useState(true);
    const videoRef = useRef(null);
    const scannerRef = useRef(null);
    const [userId, setUserId] = useState(null);
    const [lastScannedId, setLastScannedId] = useState('');
    
    // Admin state
    const [newTicketId, setNewTicketId] = useState('');
    const [tickets, setTickets] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [adminMessage, setAdminMessage] = useState({ text: '', type: '' });

    // Effect to handle Firebase Auth
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUserId(user.uid);
            } else {
                signInAnonymously(auth).catch((error) => console.error("Anonymous sign-in failed:", error));
            }
        });
        return () => unsubscribe();
    }, []);

    // Effect to fetch and listen for ticket updates for the admin panel
    useEffect(() => {
        if (!userId) return;
        const ticketsRef = ref(database, 'tickets/');
        const unsubscribe = onValue(ticketsRef, (snapshot) => {
            const data = snapshot.val();
            setTickets(data || {});
        });
        return () => unsubscribe();
    }, [userId]);


    // Effect to initialize the QR scanner
    useEffect(() => {
        if (viewMode !== 'scanner' || !videoRef.current || !isScannerActive) return;

        scannerRef.current = new QrScanner(videoRef.current, (result) => {
            if (result.data) {
                scannerRef.current.stop();
                setIsScannerActive(false);
                setLastScannedId(result.data);
                verifyTicket(result.data);
            }
        }, { highlightScanRegion: true, highlightCodeOutline: true });

        scannerRef.current.start().catch(err => {
            console.error("QR Scanner start failed:", err);
            setMessage('Could not start camera. Please grant permission.');
            setStatus('error');
        });

        return () => scannerRef.current?.destroy();
    }, [isScannerActive, viewMode]);

    const verifyTicket = async (ticketId) => {
        if (!userId) {
            setMessage('Authenticating...'); setStatus('warning'); resetScanner(); return;
        }
        if (!ticketId || typeof ticketId !== 'string' || /[.#$[\]]/.test(ticketId)) {
             setMessage('Invalid QR Code Format'); setStatus('error'); resetScanner(); return;
        }
        const ticketRef = ref(database, `tickets/${ticketId}`);
        try {
            const snapshot = await get(ticketRef);
            if (snapshot.exists()) {
                const ticketData = snapshot.val();
                if (ticketData.verified) {
                    setMessage(`Ticket already used at ${new Date(ticketData.verifiedAt).toLocaleTimeString()}`);
                    setStatus('warning');
                } else {
                    await set(ticketRef, { verified: true, verifiedAt: new Date().toISOString(), verifiedBy: userId });
                    setMessage('Access Granted'); setStatus('success');
                }
            } else {
                setMessage('Access Denied: Ticket Invalid'); setStatus('error');
            }
        } catch (error) {
            setMessage('Database Error'); setStatus('error');
        } finally {
            resetScanner(4000);
        }
    };
    
    const resetScanner = (delay = 3000) => {
        setTimeout(() => {
           setStatus('idle'); setMessage('Awaiting Scan...'); setLastScannedId(''); setIsScannerActive(true);
        }, delay);
    };

    const handleAddTicket = async (e) => {
        e.preventDefault();
        const trimmedId = newTicketId.trim();
        if (!trimmedId) {
            setAdminMessage({ text: 'Ticket ID cannot be empty.', type: 'error' });
            return;
        }
        if (tickets[trimmedId]) {
             setAdminMessage({ text: 'This Ticket ID already exists.', type: 'error' });
             return;
        }
        setIsSubmitting(true);
        const ticketRef = ref(database, `tickets/${trimmedId}`);
        try {
            await set(ticketRef, { verified: false, createdAt: new Date().toISOString() });
            setAdminMessage({ text: `Ticket "${trimmedId}" created successfully.`, type: 'success' });
            setNewTicketId('');
        } catch (error) {
            setAdminMessage({ text: 'Failed to create ticket.', type: 'error' });
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setAdminMessage({ text: '', type: '' }), 4000);
        }
    };

    const renderStatusIcon = () => {
        switch(status) {
            case 'success': return <CheckCircleIcon />;
            case 'error': return <ExclamationCircleIcon />;
            case 'warning': return <XCircleIcon />;
            default: return null;
        }
    };
    
    const sortedTickets = Object.entries(tickets).sort(([, a], [, b]) => new Date(b.createdAt) - new Date(a.createdAt));

    return (
        <div className="bg-gray-900 min-h-screen flex flex-col items-center justify-center text-gray-200 font-mono p-4 relative futuristic-bg">
            <div className="w-full max-w-md mx-auto bg-black/50 backdrop-blur-xl rounded-2xl shadow-2xl shadow-fuchsia-500/20 border border-fuchsia-500/30 z-10">
                {viewMode === 'scanner' ? (
                    // SCANNER VIEW
                    <div>
                        <div className="relative h-80">
                            {isScannerActive ? (
                                 <video ref={videoRef} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-black flex items-center justify-center">
                                     <div className="p-4 bg-gray-900 bg-opacity-80 rounded-full animate-pulse">
                                       {renderStatusIcon()}
                                   </div>
                                </div>
                            )}
                        </div>
                        <div className="p-6 text-center border-t border-fuchsia-500/20">
                            <h1 className="text-3xl font-bold mb-2 text-fuchsia-400 tracking-wider title-glow">ACCESS CONTROL</h1>
                            <p className={`text-xl transition-colors duration-300 h-8 font-light ${
                                status === 'success' ? 'text-green-400 text-glow-green' :
                                status === 'error' ? 'text-red-400 text-glow-red' :
                                status === 'warning' ? 'text-yellow-400 text-glow-yellow' :
                                'text-gray-400'
                            }`}>
                                {message}
                            </p>
                            {lastScannedId && <p className="text-sm text-gray-500 mt-2">ID: {lastScannedId}</p>}
                        </div>
                    </div>
                ) : (
                    // ADMIN VIEW
                    <div className="p-6">
                        <h1 className="text-3xl font-bold mb-4 text-center text-fuchsia-400 tracking-wider title-glow">SYSTEM ADMIN</h1>
                        <form onSubmit={handleAddTicket} className="mb-6">
                            <label htmlFor="ticketId" className="block text-sm font-medium text-gray-400 mb-2">New Access Key</label>
                            <div className="flex gap-2">
                                <input
                                    id="ticketId"
                                    type="text"
                                    value={newTicketId}
                                    onChange={(e) => setNewTicketId(e.target.value)}
                                    placeholder="e.g., VIP-ALPHA-7"
                                    className="flex-grow bg-gray-900/50 border border-fuchsia-500/30 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 transition"
                                    disabled={isSubmitting}
                                />
                                <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white font-semibold rounded-md shadow-lg hover:scale-105 hover:shadow-fuchsia-500/50 transition duration-300 disabled:opacity-50 disabled:scale-100">
                                    {isSubmitting ? 'Registering...' : 'Register'}
                                </button>
                            </div>
                            {adminMessage.text && <p className={`mt-2 text-sm ${adminMessage.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>{adminMessage.text}</p>}
                        </form>
                        
                        <div className="border-t border-fuchsia-500/20 pt-4">
                           <h2 className="text-lg font-semibold text-gray-300 mb-2">Access Key Registry ({sortedTickets.length})</h2>
                           <div className="max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                               {sortedTickets.length > 0 ? (
                                   <ul className="divide-y divide-gray-700/50">
                                       {sortedTickets.map(([id, data]) => (
                                           <li key={id} className="py-2 flex justify-between items-center text-sm">
                                               <span className={data.verified ? 'text-gray-500 line-through' : 'text-gray-200'}>{id}</span>
                                               {data.verified ? (
                                                    <span className="text-xs px-2 py-1 bg-green-900/50 text-green-400 border border-green-400/30 rounded-full">USED</span>
                                               ) : (
                                                    <span className="text-xs px-2 py-1 bg-purple-900/50 text-purple-400 border border-purple-400/30 rounded-full">ACTIVE</span>
                                               )}
                                           </li>
                                       ))}
                                   </ul>
                               ) : (
                                   <p className="text-center text-gray-500 py-4">SYSTEM EMPTY. REGISTER A KEY.</p>
                               )}
                           </div>
                        </div>
                    </div>
                )}
            </div>

            {/* View Toggle Button */}
            <button
                onClick={() => setViewMode(prev => prev === 'scanner' ? 'admin' : 'scanner')}
                className="fixed bottom-6 right-6 bg-black/50 backdrop-blur-lg border border-fuchsia-500/30 text-fuchsia-400 rounded-full shadow-lg hover:bg-fuchsia-900/50 hover:text-white hover:border-fuchsia-400 transition-all duration-300 z-20 flex items-center gap-3 px-5 py-3"
                aria-label="Toggle Admin View"
            >
                {viewMode === 'scanner' ? (
                    <>
                        <Icon path="M10.343 3.94c.09-.542.56-1.007 1.11-1.227l.554-.221c.553-.22 1.158-.22 1.71 0l.554.221c.55.22 1.02.685 1.11 1.227l.09.542c.033.19.102.37.197.54l.098.174c.217.386.583.693 1.02.86l.542.209c.59.228 1.043.793 1.043 1.413v.554c0 .62-.453 1.185-1.043 1.413l-.542.209c-.437.167-.803.474-1.02.86l-.098.174c-.095.17-.164.35-.197.54l-.09.542c-.09.542-.56 1.007-1.11 1.227l-.554.221c-.553-.22-1.158-.22-1.71 0l-.554-.221c-.55-.22-1.02-.685-1.11-1.227l-.09-.542c-.033-.19-.102-.37-.197-.54l-.098-.174c-.217-.386-.583-.693-1.02-.86l-.542-.209c-.59-.228-1.043-.793-1.043-1.413v-.554c0-.62.453-1.185-1.043-1.413l-.542-.209c-.437-.167-.803.474-1.02.86l-.098-.174c-.095-.17-.164.35-.197.54l-.09-.542zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" />
                        <span className="text-sm font-semibold">Admin</span>
                    </>
                ) : (
                    <>
                        <Icon path="M3.12 3.12a.75.75 0 011.06 0L8.25 7.19l3.07-3.07a.75.75 0 011.06 0l4.5 4.5a.75.75 0 010 1.06l-3.07 3.07 4.07 4.07a.75.75 0 01-1.06 1.06L12 13.06l-4.07 4.07a.75.75 0 01-1.06-1.06l4.07-4.07L3.12 8.25a.75.75 0 010-1.06l-.07-.07.07.07z" className="w-5 h-5"/>
                        <span className="text-sm font-semibold">Scanner</span>
                    </>
                )}
            </button>
            <style>{`
                @keyframes move-bg { 100% { background-position: 4rem 0, 4rem 4rem, 0 4rem; } }
                .futuristic-bg::before {
                    content: '';
                    position: absolute;
                    inset: 0;
                    background-image:
                        linear-gradient(90deg, #1f005c 1px, transparent 1px),
                        linear-gradient(180deg, #1f005c 1px, transparent 1px),
                        linear-gradient(45deg, #4d008c 1px, transparent 1px),
                        linear-gradient(135deg, #4d008c 1px, transparent 1px);
                    background-size: 4rem 4rem;
                    background-position: 0 0, 0 2rem, 0 0, 2rem 2rem;
                    animation: move-bg 8s linear infinite;
                    opacity: 0.2;
                    z-index: -1;
                }
                .title-glow { text-shadow: 0 0 8px rgba(217, 70, 239, 0.8), 0 0 20px rgba(168, 85, 247, 0.5); }
                .text-glow-green { text-shadow: 0 0 8px rgba(74, 222, 128, 0.8); }
                .text-glow-red { text-shadow: 0 0 8px rgba(248, 113, 113, 0.8); }
                .text-glow-yellow { text-shadow: 0 0 8px rgba(250, 204, 21, 0.8); }
                .custom-scrollbar::-webkit-scrollbar { width: 5px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background-color: rgba(217, 70, 239, 0.3); border-radius: 20px; }
            `}</style>
        </div>
    );
}

export default App;
