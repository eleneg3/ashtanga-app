import './App.css';
import { poses } from './data/poses';
import PoseCard from './components/PoseCard';

function App() {
  return (
    <div className="app">
      <header>
        <h1>Yoga Flow</h1>
        <p>Build your own yoga routine.</p>
      </header>

      <section className="pose-library">
        <h2>Yoga poses</h2>

        <div className="pose-grid">
          {poses.map((pose) => (
            <PoseCard
              key={pose.id}
              pose={pose}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
