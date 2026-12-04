
import React from 'react';
import reactDom from 'react-dom/client';
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import App from './App'

const queryClient = new QueryClient();


reactDom.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client = {queryClient}>
<App />
    </QueryClientProvider>
  </React.StrictMode>
)
