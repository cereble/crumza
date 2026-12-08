import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { demos } from './demos/index.tsx';

// Every family's demos on one page, each in a section named after its component, under strict mode so effects run
// twice the way they do in development.
function App() {
  return (
    <main>
      {demos.map(({ name, Demo }) => (
        <section key={name} id={name} aria-label={name}>
          <Demo />
        </section>
      ))}
    </main>
  );
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
