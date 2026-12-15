import { Link } from 'react-router-dom';
import HalftoneReveal from './HalftoneReveal';
import { content } from '../content';

export default function Hero() {
  return (
    <section className="hero">
      {/* Shows through if the browser has no WebGL2 */}
      <img className="hero-fill" src={content.heroImage} crossOrigin="anonymous" alt="A climber with arms outstretched on a snowy summit" />
      <div className="hero-fill">
        <HalftoneReveal
          src={content.heroImage}
          fit="contain"
          mode="mono" shape="dot" cellSize={6} angle={45}
          inkColor="#f4f1ea" paperColor="#120f17" accentColor="#ff4f2a"
          revealRadius={160} dotScale={1} contrast={1.1} brightness={0}
          invert={false} roughness={0} misregistration={0}
          softness={0.6} linger={1.2} reverse={false} wander={false}
          clickBurst intro
        />
      </div>
      <div className="hero-text">
        <h1>{content.headline}</h1>
        <p>{content.intro}</p>
        <Link to="/projects">View projects</Link>
      </div>
    </section>
  );
}
