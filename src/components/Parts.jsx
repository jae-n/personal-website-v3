import FaultyTerminal from './FaultyTerminal';
import { content } from '../content';

export function ContactLinks() {
  return (
    <ul className="contact-row">
      <li><a href={`mailto:${content.email}`}>Email</a></li>
      <li><a href={content.github}>GitHub</a></li>
      <li><a href={content.linkedin}>LinkedIn</a></li>
    </ul>
  );
}

function ProjectArt({ image }) {
  if (image) return <img className="card-art" src={image} alt="" loading="lazy" />;
  return (
    <div className="card-art" aria-hidden="true">
      <FaultyTerminal
        tint="#A7EF9E" glyphs="blocks" scale={1.5} digitSize={1.2} timeScale={0.5}
        brightness={0.75} glow={0.5} persistence={0.5} mouseStrength={0.5} mouseGlow={0.6}
        curvature={0.1} vignette={0.25} clickEffect="glitch" scramble={0.5}
        scanlineIntensity={0.5} glitchAmount={1} flickerAmount={1} noiseAmp={1}
        chromaticAberration={0} mouseReact pageLoadAnimation pause={false} lightMode={false}
      />
    </div>
  );
}

export function ProjectCards({ detailed = false }) {
  return (
    <ul className={detailed ? 'project-list' : 'cards'}>
      {content.projects.map((project) => (
        <li key={project.title}>
          <ProjectArt image={project.image} />
          <div>
            {detailed
              ? <h2><a href={project.url}>{project.title}</a></h2>
              : <h3><a href={project.url}>{project.title}</a></h3>}
            <p className="dates">{project.tools}</p>
            {detailed
              ? <ul className="points">{project.details.map((item) => <li key={item}>{item}</li>)}</ul>
              : <p>{project.summary}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
