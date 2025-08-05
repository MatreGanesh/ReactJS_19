// import React, { useState, useTransition } from 'react'

// export default function App() {

//   const [tab, setTab] = useState('home');
//   const [isPending, startTransition] = useTransition();

//   const switchTab = (newTab) => {

//     startTransition(() => {
//       setTab(newTab);
//     })
//   }

//   const setStyle = (thisTab) => {
//     return {
//       backgroundColor: tab === thisTab ? '#262626' : 'white',
//       color: tab === thisTab ? 'white' : 'black',
//       padding: '10px 20px',
//       margin: '2px'
//     };
//   };


//   return (
//     <main>
//       <div>
//         <nav>
//           <button onClick={() => switchTab('home')}
//             style={setStyle('home')}>
//             Home
//           </button>
//           <button onClick={() => switchTab('products')}
//             style={setStyle('products')}>
//             Products
//           </button>
//           <button onClick={() => switchTab('about')}
//             style={setStyle('about')}>
//             About
//           </button>
//         </nav>
//       </div>

//       <div>
//         {isPending && <p>Loading...</p>}

//         {!isPending && tab === 'home' && <h1>Home Page</h1>}

//         {!isPending && tab === 'products' && <h1>Products Page</h1>}

//         {!isPending && tab === 'about' && <h1>About Page</h1>}
//       </div>
//     </main>
//   )
// }

import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Count from './ContextAPI/Count/Count';
import Navbar from './components/Navbar';
import Items from './ContextAPI/Cart/Items';
import Cart from './ContextAPI/Cart/Cart';
import Debouncing from './DebouncingAndThrottling/Debouncing';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/count' element={<Count />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/items' element={<Items />} />
        <Route path='/debounce' element={<Debouncing />} />
      </Routes>
    </Router>
  )
}
