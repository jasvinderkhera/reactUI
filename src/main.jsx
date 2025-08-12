import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import {Provider} from 'react-redux';
import {store} from './app/store.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/root.css';
import './styles/global.css';
import './styles/media-queries.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
)
