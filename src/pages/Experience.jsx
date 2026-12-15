import Radar from '../components/Radar';
import { content } from '../content';

export default function Experience() {
  return (
    <>
      <div className="banner">
        <Radar
          color="#3ef09a" mode="sweep" speed={1} trail={0.35} scale={0.9} ringCount={6}
          spokeCount={12} targets={6} clutter={0.35} mouseInteraction ticks glow={1} tilt={0}
          centerX={0.5} centerY={0.5} brightness={1} gridOpacity={1} lineWidth={1}
          grain={0.03} fade={0} opacity={1} intro lightMode={false}
        />
        <div className="banner-text"><h1>Experience</h1></div>
      </div>
      <section className="page">
        {content.experience.map((job) => (
          <article key={job.role}>
            <h2>{job.role}</h2>
            <p className="dates">{job.company} · {job.dates}</p>
            <ul className="points">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}
      </section>
    </>
  );
}
