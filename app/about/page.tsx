export default function About() {
  return (
    <div className="flex flex-col space-y-12">
      <section className="space-y-8">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter">ABOUT ME</h1>
        <div className="space-y-6 text-xl md:text-2xl leading-relaxed max-w-2xl">
          <p>
            I am Adesida Mofeoluwa, a developer and designer obsessed with the intersection of performance and aesthetics.
          </p>
          <p>
            My work is driven by a single philosophy: <span className="text-accent font-bold italic">Simplicity is the ultimate sophistication.</span>
          </p>
          <p>
            I spent the last few years building tools that help people work better, faster, and with more focus. 
            I believe that the best products are the ones that disappear and let the user focus on their task.
          </p>
        </div>
      </section>

      <section className="pt-12 border-t border-black/5 grid md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">EXPERIENCE</h2>
          <ul className="space-y-2 font-heading font-bold text-lg tracking-widest uppercase">
            <li>Frontend Architect</li>
            <li>UI/UX Designer</li>
            <li>Technical Writer</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight">STACK</h2>
          <ul className="space-y-2 font-heading font-bold text-lg tracking-widest uppercase">
            <li>React / Next.js</li>
            <li>Tailwind CSS</li>
            <li>TypeScript</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
