import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import { clearCredentials } from './feature/auth/authSlice'
import { apiSlice } from './app/apiSlice'
import { Toaster } from 'react-hot-toast'

window.addEventListener('auth:logout', () => {
  store.dispatch(clearCredentials());
  store.dispatch(apiSlice.util.resetApiState());
  window.location.href = '/login';
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { fontSize: '14px' },
        }}
      />
      <App />
    </Provider>
  </StrictMode>
)