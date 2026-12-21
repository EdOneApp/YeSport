import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// GitHub Pages : 404.html redirige vers index.html en gardant le chemin demandé (voir scripts/postbuild).
const redirect = sessionStorage.getItem('yesport-redirect')
if (redirect) {
  sessionStorage.removeItem('yesport-redirect')
  history.replaceState(null, '', redirect)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
