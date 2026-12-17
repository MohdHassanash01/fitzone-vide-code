import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';

function PlaceholderShell() {
  return (
    <main className="min-h-screen bg-surface text-on-surface flex items-center justify-center p-gutter-lg">
      <div className="max-w-md w-full rounded-lg bg-surface-container-low border border-outline-variant p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
        <span className="w-12 h-12 rounded bg-neon-lime text-on-neon-lime flex items-center justify-center">
          <Dumbbell className="w-6 h-6" aria-hidden="true" />
        </span>
        <h1 className="font-headline text-headline-lg text-on-surface tracking-tight">
          FITZONE
        </h1>
        <p className="text-body-md text-on-surface-variant">
          Frontend workspace scaffolded and ready for development.
        </p>
      </div>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<PlaceholderShell />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
