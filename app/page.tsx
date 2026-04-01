import fs from 'fs';
import path from 'path';
import ScrollyCanvas from '../components/ScrollyCanvas';
import Projects from '../components/Projects';
import SmoothScroll from '../components/SmoothScroll';
import Navbar from '../components/Navbar';
import SectionPlaceholder from '../components/SectionPlaceholder';
import About from '../components/About';
import Services from '../components/Services';
import Contact from '../components/Contact';

export default function Home() {
  // Read image sequence from public/sequence
  const sequenceDir = path.join(process.cwd(), 'public', 'sequence');
  const files = fs.readdirSync(sequenceDir);

  // Filter and sort images
  const images = files
    .filter((file) => file.endsWith('.png') || file.endsWith('.webp'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((file) => `/sequence/${file}`);

  return (
    <SmoothScroll>
      <main className="bg-[#121212] min-h-screen">
        <Navbar />
        {/* Home Section */}
        <section id="home">
          <ScrollyCanvas imageUrls={images} />
        </section>

        {/* Use Projects as part of the flow, but we need About/Degree/Contact specific sections */}

        <About />

        <Services />

        {/* Projects can serve as 'Work' or we leave it here */}
        <Projects />

        <Contact />
      </main>
    </SmoothScroll>
  );
}
