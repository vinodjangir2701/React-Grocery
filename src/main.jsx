import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import StoreProvider from './context/StoreProvider.jsx'
import UserProvider from './context/UserProvider.jsx'
import AddressProvider from './context/AddressProvider.jsx'
import WishListProvider from './context/WishListProvider.jsx'
import OrderProvider from './context/OrderProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
      <StoreProvider>
        <AddressProvider>
          <WishListProvider>
            <OrderProvider>
              <App />
            </OrderProvider>
          </WishListProvider>
        </AddressProvider>
      </StoreProvider>
    </UserProvider>
  </StrictMode>,
)
