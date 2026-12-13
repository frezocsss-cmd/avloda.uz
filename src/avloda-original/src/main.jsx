import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import { StoreProvider } from './lib/store.jsx'
import './index.css'

// Inside an embedded preview frame the URL can't be used for routing,
// so keep the current page in memory there.
const Router = window.self === window.top && /^(https?|file):$/.test(window.location.protocol) ? HashRouter : MemoryRouter

createRoot(document.getElementById('root')).render(
  <Router><StoreProvider><App /></StoreProvider></Router>,
)
