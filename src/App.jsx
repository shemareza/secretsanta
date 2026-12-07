import { useState, useEffect } from 'react';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, onSnapshot, doc, updateDoc, addDoc, deleteDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCI1uj4_VMHPNTL3KzlfdYGQwj7X7eUBQU",
  authDomain: "secret-santa-edad6.firebaseapp.com",
  projectId: "secret-santa-edad6",
  storageBucket: "secret-santa-edad6.firebasestorage.app",
  messagingSenderId: "970638448844",
  appId: "1:970638448844:web:185df41b7b0520d07eca69",
  measurementId: "G-CZQWB5VKF9"
};

const app = initializeApp(firebaseConfig);
// NOTE: We assign this to the global 'window.db' so the rest of the code finds it easily!
window.db = getFirestore(app); 
const ALLOWED_NAMES = ['Leda', 'Ramtin', 'Sherry', 'Mojgan', 'Aria', 'Ahva', 'Mike', 'Sammy', 'Shema'];
const WISH_COLLECTION = 'wishlistItems';

// --- Seed Data ---
const INITIAL_DATA = [
  { recipient: 'Shema', title: 'Bobbie goods - Day to night', category: 'Coloring Books', price: '$', link: 'https://bobbiegoods.com/collections/coloring-books/products/day-to-night-coloring-book' },
  { recipient: 'Shema', title: 'Bobbie goods - On the job', category: 'Coloring Books', price: '$', link: 'https://bobbiegoods.com/collections/coloring-books/products/on-the-job-coloring-book' },
  { recipient: 'Shema', title: 'Bobbie goods - Summer break', category: 'Coloring Books', price: '$', link: 'https://bobbiegoods.com/collections/coloring-books/products/imperfect-summer-break-coloring-book' },
  { recipient: 'Shema', title: 'Coco wyo - Girl moments', category: 'Coloring Books', price: '$', link: 'https://cocowyo.com/products/girl-moments-coloring-book-vol-3' },
  { recipient: 'Shema', title: 'Coco wyo - Cozy cafe', category: 'Coloring Books', price: '$', link: 'https://cocowyo.com/products/cozy-cafe-coloring-book' },
  { recipient: 'Shema', title: 'Pottery barn frames in dark walnut (need 2 different sizes)', category: 'Home', price: '$' },
  { recipient: 'Shema', title: 'Hobby cart with organizers', description: 'To fit 320 alcohol markers. Consult Sammy!', category: 'Home', price: '$' },
  { recipient: 'Shema', title: 'Lucky honey pilates socks', category: 'Clothing', price: '$' },
  { recipient: 'Shema', title: 'Lip mask', category: 'Beauty', price: '$' },
  { recipient: 'Shema', title: 'New balance 204l', description: 'Size 7', category: 'Clothing', price: '$' },
  { recipient: 'Shema', title: 'Posca markers - 5 br', category: 'Art Supplies', price: '$$' },
  { recipient: 'Shema', title: 'Posca markers - 62 count', category: 'Art Supplies', price: '$$' },
  { recipient: 'Shema', title: 'Posca markers - 16 count', category: 'Art Supplies', price: '$$' },
  { recipient: 'Shema', title: 'Magsafe charger in sand', category: 'Tech', price: '$$' },
  { recipient: 'Shema', title: 'Othello cardigan in perfect green', description: 'Size Small', category: 'Clothing', price: '$$' },
  { recipient: 'Shema', title: 'Apple air tags', category: 'Tech', price: '$$' },
  { recipient: 'Shema', title: 'Calpak expandable tote in Walnut', category: 'Accessories', price: '$$$' },
  { recipient: 'Shema', title: 'Dome huggies', category: 'Earrings', price: '$$$' },
  { recipient: 'Shema', title: 'Figure hoops', category: 'Earrings', price: '$$$' },
  { recipient: 'Shema', title: 'Coach bag', category: 'Accessories', price: '$$$' },
  { recipient: 'Sherry', title: 'Face cream', category: 'Beauty' },
  { recipient: 'Sherry', title: 'Salt and pepper shaker', category: 'Home' },
  { recipient: 'Sherry', title: 'Queen size fitted sheets (Only)', category: 'Home' },
  { recipient: 'Sherry', title: 'Open front sweater', description: 'Large or Extra Large', category: 'Clothing' },
  { recipient: 'Sherry', title: 'Pillows', category: 'Home' },
  { recipient: 'Sherry', title: 'Drawing pencils', description: 'With different shades', category: 'Art Supplies' },
  { recipient: 'Sherry', title: 'Laundry basket', category: 'Home' },
  { recipient: 'Leda', title: 'Cute kindle case for 11th gen paperwhite signature', description: 'Must have hand grip', category: 'Tech Accessories' },
  { recipient: 'Leda', title: 'Lucky honey pilates socks', category: 'Clothing' },
  { recipient: 'Leda', title: 'Barnes and noble gift card', category: 'Gift Cards' },
  { recipient: 'Leda', title: 'Nordstrom rack gift card', category: 'Gift Cards' },
  { recipient: 'Leda', title: 'Amazon Item 1', category: 'General', link: 'https://a.co/d/0aEqGmb2' },
  { recipient: 'Leda', title: 'Amazon Item 2', category: 'General', link: 'https://a.co/d/0hDaih0k' },
  { recipient: 'Leda', title: 'Amazon Item 3', category: 'General', link: 'https://a.co/d/0e7boC96' },
  { recipient: 'Leda', title: 'Amazon Item 4', category: 'General', link: 'https://a.co/d/05p2fXBR' },
  { recipient: 'Leda', title: 'Amazon Item 5', category: 'General', link: 'https://a.co/d/001DHo7a' },
  { recipient: 'Leda', title: 'GLDN micro signet ring duo set', description: 'Initials R, L, Size 6', category: 'Jewelry', link: 'https://gldn.com/collections/personalized-jewelry/products/micro-signet-ring-duo-set' },
  { recipient: 'Leda', title: 'Cartier watch (Panthere de Cartier)', category: 'Jewelry', link: 'https://www.cartier.com/en-us/watches/collections/panthere-de-cartier/panthere-de-cartier-watch-CRWSPN0016.html' },
  { recipient: 'Ramtin', title: 'Surprise me', category: 'General' }
];

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loginName, setLoginName] = useState('');
  const [dbConnected, setDbConnected] = useState(false);
  const [items, setItems] = useState([]);
  const [hasSeeded, setHasSeeded] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  // Object to track adding state: { person: 'Name', category: 'Category' }
  const [addingFor, setAddingFor] = useState(null); 

  // Object to track collapsible sections: { 'Shema': true, 'Sherry': false }
  const [expandedSections, setExpandedSections] = useState(
    ALLOWED_NAMES.reduce((acc, name) => ({ ...acc, [name]: true }), {})
  );

  // Countdown State
  const [timeLeft, setTimeLeft] = useState('');

  // New Item Form State
  const [newItem, setNewItem] = useState({ title: '', brand: '', price: '', link: '', description: '', category: '' });
  
  // Edit State (Shema & Sammy Only)
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  
  // Custom Delete Confirmation State
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // 1. Fetch Wishlist Items
  useEffect(() => {
    if (!currentUser) return;

    if (typeof db === 'undefined' || !db) {
      console.warn("Database not connected, using initial seed data.");
      setItems(INITIAL_DATA.map((item, index) => ({ id: `local-${index}`, purchased: false, ...item })));
      setDbConnected(false);
      return;
    }

    const itemsRef = collection(db, 'artifacts', 'secretsanta', 'public', 'data', WISH_COLLECTION);
    
    const unsubscribe = onSnapshot(itemsRef, (snapshot) => {
      const fetchedItems = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setItems(fetchedItems);
      setDbConnected(true);

      if (fetchedItems.length === 0 && !hasSeeded) {
        setHasSeeded(true);
        seedDatabase();
      }
    }, (error) => {
      console.error("Error fetching items:", error);
    });

    return () => unsubscribe();
  }, [currentUser, hasSeeded]);

  // 2. Countdown Timer
  useEffect(() => {
    const target = new Date('December 24, 2026 00:00:00').getTime();
    
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;
      
      if (distance < 0) {
        setTimeLeft('Gifts are due!');
        clearInterval(interval);
        return;
      }
      
      const d = Math.floor(distance / (1000 * 60 * 60 * 24));
      const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((distance % (1000 * 60)) / 1000);
      
      setTimeLeft(`${d}d ${h}h ${m}m ${s}s`);
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  // --- Handlers ---

  const toggleSection = (person) => {
    setExpandedSections(prev => ({
      ...prev,
      [person]: !prev[person]
    }));
  };

  const seedDatabase = async () => {
    if (!dbConnected || typeof db === 'undefined') return;
    const itemsRef = collection(db, 'artifacts', 'secretsanta', 'public', 'data', WISH_COLLECTION);
    for (const item of INITIAL_DATA) {
      try {
        await addDoc(itemsRef, {
          recipient: item.recipient,
          title: item.title,
          brand: item.brand || '',
          price: item.price || '',
          link: item.link || '',
          description: item.description || '',
          category: item.category || 'General',
          purchased: false,
          addedAt: Date.now()
        });
      } catch (err) {
        console.error("Error seeding item:", err);
      }
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const formattedName = loginName.trim();
    const capitalized = formattedName.charAt(0).toUpperCase() + formattedName.slice(1).toLowerCase();
    
    if (ALLOWED_NAMES.includes(capitalized)) {
      setCurrentUser(capitalized);
      setLoginError('');
    } else {
      setLoginError('Sorry, you are not on the Secret Santa list!');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setLoginName('');
  };

  const togglePurchased = async (item) => {
    if (!dbConnected || typeof db === 'undefined') {
      setItems(items.map(i => i.id === item.id ? { ...i, purchased: !i.purchased } : i));
      return;
    }
    const itemRef = doc(db, 'artifacts', 'secretsanta', 'public', 'data', WISH_COLLECTION, item.id);
    try {
      await updateDoc(itemRef, {
        purchased: !item.purchased
      });
    } catch (err) {
      console.error("Error updating item:", err);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItem.title.trim() || !addingFor) return;

    // Use the category from the addingFor state if it exists, otherwise use the typed one, otherwise General
    const finalCategory = addingFor.category || newItem.category || 'General';

    if (!dbConnected || typeof db === 'undefined') {
      const newItemObj = {
        id: `local-${Date.now()}`,
        recipient: addingFor.person,
        title: newItem.title,
        brand: newItem.brand,
        price: newItem.price,
        link: newItem.link,
        description: newItem.description,
        category: finalCategory,
        purchased: false,
        addedAt: Date.now()
      };
      setItems([...items, newItemObj]);
      setNewItem({ title: '', brand: '', price: '', link: '', description: '', category: '' });
      setAddingFor(null);
      return;
    }

    const itemsRef = collection(db, 'artifacts', 'secretsanta', 'public', 'data', WISH_COLLECTION);
    try {
      await addDoc(itemsRef, {
        recipient: addingFor.person,
        title: newItem.title,
        brand: newItem.brand,
        price: newItem.price,
        link: newItem.link,
        description: newItem.description,
        category: finalCategory,
        purchased: false,
        addedAt: Date.now()
      });
      setNewItem({ title: '', brand: '', price: '', link: '', description: '', category: '' });
      setAddingFor(null);
    } catch (err) {
      console.error("Error adding item:", err);
    }
  };

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditForm({
      title: item.title || '',
      brand: item.brand || '',
      price: item.price || '',
      link: item.link || '',
      description: item.description || '',
      category: item.category || 'General'
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = async (id) => {
    if (!dbConnected || typeof db === 'undefined') {
      setItems(items.map(i => i.id === id ? { ...i, ...editForm } : i));
      setEditingId(null);
      return;
    }
    const itemRef = doc(db, 'artifacts', 'secretsanta', 'public', 'data', WISH_COLLECTION, id);
    try {
      await updateDoc(itemRef, {
        ...editForm
      });
      setEditingId(null);
    } catch (err) {
      console.error("Error updating item:", err);
    }
  };

  const deleteItem = async (id) => {
    if (!dbConnected || typeof db === 'undefined') {
      setItems(items.filter(i => i.id !== id));
      setConfirmDeleteId(null);
      return;
    }

    const itemRef = doc(db, 'artifacts', 'secretsanta', 'public', 'data', WISH_COLLECTION, id);
    try {
      await deleteDoc(itemRef);
      setConfirmDeleteId(null);
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  const getAvatar = (name) => `https://api.dicebear.com/7.x/fun-emoji/svg?seed=${name}&backgroundColor=f4e1e1,d1e0d7,f9eed1,e2d1f9`;

  // --- Login View ---
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-rose-50 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-10 left-10 text-rose-200 opacity-50">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 14l4-5 4 5" /><path d="M7 21l5-6 5 6" /><path d="M9 9l3-4 3 4" /><path d="M12 2v2" /></svg>
        </div>
        <div className="absolute bottom-10 right-10 text-emerald-200 opacity-50">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>
        </div>
        
        <div className="bg-white rounded-3xl shadow-xl border-4 border-rose-100 p-8 max-w-md w-full relative z-10 text-center">
          <div className="flex justify-center mb-4 text-emerald-600">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 12 20 22 4 22 4 12"></polyline><rect x="2" y="7" width="20" height="5"></rect><line x1="12" y1="22" x2="12" y2="7"></line><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path></svg>
          </div>
          <h1 className="text-4xl font-extrabold text-rose-700 mb-2 tracking-tight uppercase">Secret Santa 2026</h1>
          <p className="text-gray-500 mb-8 italic">Time to get sneaky.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Enter your name..."
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-rose-400 focus:bg-white transition-all text-lg text-center"
              />
            </div>
            {loginError && <p className="text-rose-500 text-sm font-medium">{loginError}</p>}
            <button 
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg transition-transform transform hover:-translate-y-1"
            >
              Enter Winter Wonderland
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- Dashboard View ---
  
  // Create a display array with the Current User at the very top, followed by everyone else
  const displayNames = [
    currentUser, 
    ...ALLOWED_NAMES.filter(name => name !== currentUser)
  ];

  return (
    <div className="min-h-screen bg-[#f9faf9] pb-20">
      <header className="bg-rose-700 text-white p-6 shadow-md rounded-b-3xl mb-8">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-black tracking-tight flex items-center justify-center sm:justify-start gap-2">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 14l4-5 4 5" /><path d="M7 21l5-6 5 6" /><path d="M9 9l3-4 3 4" /><path d="M12 2v2" /></svg>
              SECRET SANTA 2026
            </h1>
            <p className="text-rose-100 font-medium mt-1">Time to get sneaky.</p>
          </div>
          
          <div className="flex flex-col items-center sm:items-end gap-2">
            <div className="flex items-center gap-2 bg-rose-800/50 px-3 py-1.5 rounded-full text-sm font-medium text-rose-50">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              <span>Due: {timeLeft}</span>
            </div>
            <div className="flex items-center gap-4 bg-rose-800 px-4 py-2 rounded-full">
              <img src={getAvatar(currentUser)} alt={currentUser} className="w-10 h-10 rounded-full bg-white border-2 border-white" />
              <span className="font-bold">Hi, {currentUser}!</span>
              <button onClick={handleLogout} className="text-sm bg-white text-rose-700 px-3 py-1 rounded-full font-bold hover:bg-rose-50 transition-colors">
                Exit
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 space-y-8">
        
        {/* Rules Banner */}
        <div className="bg-rose-100 text-rose-900 border-2 border-rose-200 p-4 rounded-2xl shadow-sm text-center">
          <h3 className="text-xl font-black mb-1">🎅 IMPORTANT RULES 🎅</h3>
          <p className="font-semibold text-lg">No Gift Cards! Budget is a soft $50.</p>
        </div>

        {displayNames.map(person => {
          const personItems = items.filter(i => i.recipient === person);
          const isExpanded = expandedSections[person];
          const isMyList = person === currentUser;
          
          const groupedItems = personItems.reduce((acc, item) => {
            const cat = item.category || 'General';
            if (!acc[cat]) acc[cat] = [];
            acc[cat].push(item);
            return acc;
          }, {});

          return (
            <section key={person} className={`bg-white rounded-3xl shadow-sm border-2 ${isMyList ? 'border-rose-200' : 'border-emerald-50'} overflow-hidden`}>
              {/* Collapsible Header */}
              <button 
                onClick={() => toggleSection(person)}
                className={`w-full transition-colors px-6 py-4 border-b flex items-center justify-between text-left ${isMyList ? 'bg-rose-50 hover:bg-rose-100 border-rose-100' : 'bg-emerald-50 hover:bg-emerald-100 border-emerald-100'}`}
              >
                <div className="flex items-center gap-4">
                  <img src={getAvatar(person)} alt={person} className={`w-16 h-16 rounded-full bg-white shadow-sm border-2 ${isMyList ? 'border-rose-300' : 'border-emerald-200'}`} />
                  <h2 className="text-2xl font-bold text-gray-800">
                    {isMyList ? "My Wishlist" : `${person}'s List`}
                  </h2>
                </div>
                <div className={`${isMyList ? 'text-rose-600 bg-rose-200/50' : 'text-emerald-600 bg-emerald-200/50'} p-2 rounded-full`}>
                  {isExpanded ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  )}
                </div>
              </button>

              {/* Expandable Content */}
              {isExpanded && (
                <div className="p-6">
                  {personItems.length === 0 ? (
                    <div className="text-center py-8 text-gray-400 italic bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                      No wishes added yet. Be the first to add an idea!
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {Object.entries(groupedItems).map(([category, catItems]) => (
                        <div key={category}>
                          <h3 className={`text-xl font-black border-b-2 pb-2 mb-4 capitalize ${isMyList ? 'text-rose-800 border-rose-100' : 'text-emerald-800 border-emerald-100'}`}>
                            {category}
                          </h3>
                          <ul className="space-y-4">
                            {catItems.map(item => {
                              // Completely hide purchased visual indicators if looking at own list
                              const showAsPurchased = !isMyList && item.purchased;

                              return (
                                <li key={item.id} className={`flex flex-col gap-4 p-4 rounded-2xl transition-colors ${showAsPurchased ? 'bg-gray-50 border border-gray-200 opacity-80' : 'bg-white border-2 border-rose-50 hover:border-rose-100'}`}>
                                  {editingId === item.id ? (
                                    <div className="space-y-3 bg-emerald-50 p-4 rounded-xl border border-emerald-200">
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <input type="text" value={editForm.title} onChange={e => setEditForm({...editForm, title: e.target.value})} className="px-3 py-2 rounded-lg border w-full font-bold" placeholder="Title" />
                                        <input type="text" value={editForm.category} onChange={e => setEditForm({...editForm, category: e.target.value})} className="px-3 py-2 rounded-lg border w-full" placeholder="Category" />
                                        <input type="text" value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} className="px-3 py-2 rounded-lg border w-full col-span-1 md:col-span-2" placeholder="Description" />
                                        <input type="text" value={editForm.brand} onChange={e => setEditForm({...editForm, brand: e.target.value})} className="px-3 py-2 rounded-lg border w-full" placeholder="Brand" />
                                        <input type="text" value={editForm.price} onChange={e => setEditForm({...editForm, price: e.target.value})} className="px-3 py-2 rounded-lg border w-full" placeholder="Price" />
                                        <input type="text" value={editForm.link} onChange={e => setEditForm({...editForm, link: e.target.value})} className="px-3 py-2 rounded-lg border w-full col-span-1 md:col-span-2" placeholder="Link" />
                                      </div>
                                      <div className="flex gap-2 justify-end mt-2">
                                        <button onClick={cancelEditing} className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-lg font-semibold">Cancel</button>
                                        <button onClick={() => saveEdit(item.id)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-semibold">Save</button>
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                                      <div className="flex-1 space-y-2">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <h4 className={`text-lg font-bold ${showAsPurchased ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                                            {item.title}
                                          </h4>
                                          {['Shema', 'Sammy'].includes(currentUser) && (
                                            <div className="flex items-center gap-1 ml-2">
                                              <button onClick={() => startEditing(item)} className="text-xs bg-rose-100 text-rose-700 px-2 py-1 rounded hover:bg-rose-200 font-semibold">Edit</button>
                                              
                                              {confirmDeleteId === item.id ? (
                                                <div className="flex items-center gap-1">
                                                  <button onClick={() => deleteItem(item.id)} className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 font-semibold shadow-sm">Sure?</button>
                                                  <button onClick={() => setConfirmDeleteId(null)} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300 font-semibold">Cancel</button>
                                                </div>
                                              ) : (
                                                <button onClick={() => setConfirmDeleteId(item.id)} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300 font-semibold">Delete</button>
                                              )}
                                            </div>
                                          )}
                                        </div>
                                        
                                        {item.description && (
                                          <p className="text-sm text-gray-600 bg-rose-50/50 p-2 rounded-lg border border-rose-50/50">
                                            📝 {item.description}
                                          </p>
                                        )}

                                        <div className="flex flex-wrap gap-2 text-sm text-gray-500">
                                          {item.brand && <span className="bg-gray-100 px-2 py-0.5 rounded-md border border-gray-200">Brand: {item.brand}</span>}
                                          {item.price && <span className="bg-emerald-50 text-emerald-700 font-semibold px-2 py-0.5 rounded-md border border-emerald-100">{item.price}</span>}
                                        </div>
                                      </div>

                                      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mt-4 sm:mt-0">
                                        {item.link && (
                                          <a 
                                            href={item.link.startsWith('http') ? item.link : `https://${item.link}`}
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 px-4 py-2 rounded-xl font-semibold transition-colors flex-1 sm:flex-none"
                                          >
                                            View Item <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                          </a>
                                        )}
                                        
                                        {/* Only show Mark as Purchased button if it's NOT their own list */}
                                        {!isMyList && (
                                          <button 
                                            onClick={() => togglePurchased(item)}
                                            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-bold transition-all shadow-sm flex-1 sm:flex-none ${item.purchased ? 'bg-gray-100 text-gray-500 hover:bg-gray-200 border border-gray-200' : 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-md'}`}
                                          >
                                            {item.purchased ? (
                                              <>Unmark Purchased</>
                                            ) : (
                                              <>
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                                Mark
                                              </>
                                            )}
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                          
                          {/* "Add to Category" Button */}
                          <div className="mt-3 text-right">
                             {addingFor?.person !== person || addingFor?.category !== category ? (
                                <button 
                                  onClick={() => {
                                    setAddingFor({ person, category });
                                    setNewItem({ title: '', brand: '', price: '', link: '', description: '', category: '' });
                                  }}
                                  className={`text-sm font-semibold transition-colors inline-flex items-center gap-1 px-3 py-1 rounded-lg ${isMyList ? 'text-rose-600 hover:text-rose-800 bg-rose-50' : 'text-emerald-600 hover:text-emerald-800 bg-emerald-50'}`}
                                >
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                  Add to {category}
                                </button>
                             ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add Item Form Toggle (General or Specific Category) */}
                  <div className="mt-6 pt-4">
                    {addingFor?.person === person ? (
                      <form onSubmit={handleAddItem} className="bg-rose-50 p-5 rounded-2xl border border-rose-100 space-y-4 shadow-inner">
                        <h4 className="font-bold text-rose-800 mb-2">
                          Add a {addingFor.category ? `new ${addingFor.category} idea` : 'brand new idea'} {isMyList ? 'for yourself' : `for ${person}`}
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <input required type="text" placeholder="Gift Name (e.g. Salt & Pepper Shakers)" value={newItem.title} onChange={e => setNewItem({...newItem, title: e.target.value})} className="px-4 py-2 rounded-lg border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 w-full" />
                          
                          {/* Only show category input if we aren't adding to a specific pre-existing category */}
                          {!addingFor.category && (
                            <input type="text" placeholder="Category (e.g. Clothing, Home)" value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="px-4 py-2 rounded-lg border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 w-full" />
                          )}

                          <textarea placeholder="Description or Notes" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} className={`px-4 py-2 rounded-lg border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 w-full resize-none ${!addingFor.category ? 'col-span-1 md:col-span-2' : ''}`} rows="2" />
                          <input type="text" placeholder="Brand (Optional)" value={newItem.brand} onChange={e => setNewItem({...newItem, brand: e.target.value})} className="px-4 py-2 rounded-lg border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 w-full" />
                          <input type="text" placeholder="Price (e.g. $$, or $25)" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} className="px-4 py-2 rounded-lg border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 w-full" />
                          <input type="text" placeholder="Link (Optional URL)" value={newItem.link} onChange={e => setNewItem({...newItem, link: e.target.value})} className="px-4 py-2 rounded-lg border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 w-full col-span-1 md:col-span-2" />
                        </div>
                        <div className="flex gap-2 justify-end pt-2">
                          <button type="button" onClick={() => setAddingFor(null)} className="px-4 py-2 text-gray-500 hover:text-gray-700 font-semibold">Cancel</button>
                          <button type="submit" className="px-6 py-2 bg-rose-700 hover:bg-rose-800 text-white rounded-lg font-bold shadow-md transition-colors">Add to List</button>
                        </div>
                      </form>
                    ) : (
                      <div className={`border-t pt-4 flex justify-center ${isMyList ? 'border-rose-100' : 'border-emerald-100'}`}>
                        <button 
                          onClick={() => {
                            setAddingFor({ person, category: null }); // Null category allows them to type a new one
                            setNewItem({ title: '', brand: '', price: '', link: '', description: '', category: '' });
                          }}
                          className="flex items-center gap-2 text-rose-600 font-bold hover:text-rose-700 transition-colors p-2 rounded-xl hover:bg-rose-50 w-full sm:w-auto justify-center border border-dashed border-rose-200"
                        >
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> 
                          Create a new category & idea
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              )}
            </section>
          );
        })}
      </main>
    </div>
  );
}