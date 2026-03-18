import React from 'react';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './pages/Dashboard';
import './styles/globals.css';
import './styles/theme.css';

function App() {
  return (
    <Layout>
      <Dashboard />
    </Layout>
  );
}

export default App;
