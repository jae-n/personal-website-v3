import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { ContactLinks, ProjectCards } from '../components/Parts';

export default function Home() {
  return (
    <>
      <Hero />
      <div className="panels">
        <Link to="/about" className="panel contours"><h2>About</h2><p>Who I am and what I enjoy</p></Link>
        <Link to="/experience" className="panel contours"><h2>Experience</h2><p>Where I’ve worked</p></Link>
      </div>
      <section className="page wide"><h2>Projects</h2><ProjectCards /></section>
      <section className="page wide"><h2>Get in touch</h2><ContactLinks /></section>
    </>
  );
}
