import Navbar from "@/components/Navbar";
import HomeSection from "@/components/HomeSection";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="relative min-h-screen">
      {/* Ambient background glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
      >
        <div
          className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full opacity-[0.15]"
          style={{
            background:
              "radial-gradient(circle, #a7f3d0 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute bottom-[10%] right-[-10%] h-[500px] w-[500px] rounded-full opacity-[0.10]"
          style={{
            background:
              "radial-gradient(circle, #6ee7b7 0%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <HomeSection />
        <About />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
