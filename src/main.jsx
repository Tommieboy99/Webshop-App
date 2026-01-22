import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import './main.css';
import App from './App';
import Home from './components/Main/Home/Home';
import Store from './components/Main/Store/Store';
import Cart from './components/Main/Cart/Cart';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "store", element: <Store /> },
      { path: "cart", element: <Cart /> },
    ]
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
