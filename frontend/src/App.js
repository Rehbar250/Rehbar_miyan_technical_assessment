// App.jsx
// Root application layout: TopBar + Sidebar + PipelineCanvas + Toast

import { useState, useCallback } from 'react';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { PipelineCanvas } from './components/PipelineCanvas';
import { Toast } from './components/Toast';

function App() {
  const [toastState, setToastState] = useState({
    isVisible: false,
    data: null,
    isError: false,
    errorMessage: '',
  });

  const handleSubmitResult = useCallback(({ data, error }) => {
    if (error) {
      setToastState({
        isVisible: true,
        data: null,
        isError: true,
        errorMessage: error,
      });
    } else {
      setToastState({
        isVisible: true,
        data,
        isError: false,
        errorMessage: '',
      });
    }
  }, []);

  const handleToastClose = useCallback(() => {
    setToastState((prev) => ({ ...prev, isVisible: false }));
  }, []);

  return (
    <div className="app-root">
      {/* ── Top bar ── */}
      <TopBar onSubmitResult={handleSubmitResult} />

      {/* ── Main content: Sidebar + Canvas ── */}
      <div className="main-content">
        <Sidebar />
        <PipelineCanvas />
      </div>

      {/* ── Toast notification ── */}
      <Toast
        data={toastState.data}
        isVisible={toastState.isVisible}
        onClose={handleToastClose}
        isError={toastState.isError}
        errorMessage={toastState.errorMessage}
      />
    </div>
  );
}

export default App;
