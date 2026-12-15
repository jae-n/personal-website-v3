import { content } from '../content';

const links = [
  ['Email', `mailto:${content.email}`, content.email],
  ['GitHub', content.github, 'jae-n'],
  ['LinkedIn', content.linkedin, 'james-nguyen-b915a5233'],
];

export default function Contact() {
  return (
    <>
      <div className="strip contours"><h1>Contact</h1></div>
      <section className="page wide">
        <p>Email me, or find me on GitHub and LinkedIn.</p>
        <ul className="tiles">
          {links.map(([label, href, detail]) => (
            <li key={label}><a href={href}><strong>{label}</strong><span>{detail}</span></a></li>
          ))}
        </ul>
      </section>
    </>
  );
}
