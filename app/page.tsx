'use client';

export default function Home() {
  return (
    <div className="flex flex-col space-y-24">
      {/* Hero Section */}
      <section className="flex flex-col space-y-6">
        <h1 className="text-7xl md:text-9xl font-bold tracking-tighter leading-tight">
          BUILDING <br />
          FOR THE <br />
          <span className="text-accent">FUTURE.</span>
        </h1>
        <p className="text-xl md:text-2xl max-w-xl leading-relaxed">
          I'm Adesida Mofeoluwa. I build clean, high-performance digital experiences that focus on clarity and impact.
        </p>
      </section>

      {/* Newsletter Section */}
      <section className="flex flex-col space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold tracking-tighter">JOIN THE NEWSLETTER</h2>
          <p className="text-lg text-black/70">Weekly insights on design, development, and building in public.</p>
        </div>
        
        <form className="flex flex-col md:flex-row gap-4 max-w-2xl" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="EMAIL@EXAMPLE.COM" 
            className="flex-grow bg-white border-2 border-black px-6 py-4 font-heading font-bold text-lg tracking-widest focus:outline-none focus:border-accent transition-colors"
            required
          />
          <button 
            type="submit" 
            className="bg-accent text-white px-12 py-4 font-heading font-bold text-lg tracking-widest hover:bg-black transition-colors uppercase"
          >
            SUBSCRIBE
          </button>
        </form>
      </section>

      {/* Minimal Supporting Section */}
      <section className="pt-12 border-t border-black/5">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-widest">WHAT I DO</h3>
            <p className="text-lg leading-relaxed text-black/70">
              I specialize in frontend development, minimalist UI design, and technical writing. 
              My goal is to strip away the noise and focus on what matters.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-widest">WHY I DO IT</h3>
            <p className="text-lg leading-relaxed text-black/70">
              In a world of digital clutter, simplicity is a superpower. 
              I believe in building products that are fast, accessible, and honest.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
