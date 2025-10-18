import React from 'react';
import { StoreProvider } from './context/Store';
import GraphView from './components/GraphView';
import Sidebar from './components/Sidebar';
import UserPanel from './components/UserPanel';
import ErrorBoundary from './components/ErrorBoundary';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  return (
    <StoreProvider>
      <ErrorBoundary>
        <Sidebar />
        <GraphView />
        <UserPanel />
        <ToastContainer />
      </ErrorBoundary>
    </StoreProvider>
  );
}
