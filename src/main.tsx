import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';
import { AntdProvider } from './providers/AntdProvider';
import App from './App';
import './index.css';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryProvider>
      <AntdProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AntdProvider>
    </QueryProvider>
  </StrictMode>
);
