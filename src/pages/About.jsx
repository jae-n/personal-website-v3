import { content } from '../content';

const facts = [
  ['Now', 'Software Engineer I at Raytheon'],
  ['Focus', 'Software close to the hardware'],
  ['Side projects', 'Physics engine, combat analytics and homelab'],
];

export default function About() {
  return (
    <>
      <div className="strip contours"><h1>About</h1></div>
      <section className="page wide">
        {content.about.map((text) => <p key={text}>{text}</p>)}
        <dl className="tiles">
          {facts.map(([term, detail]) => <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>)}
        </dl>
      </section>
    </>
  );
}
