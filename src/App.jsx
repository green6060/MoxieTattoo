import { Layout, Navbar, Hero, Portfolio, ParallaxSection } from "./components";

function App() {
  return (
    <Layout>
      <Navbar />
      <Hero />
      <Portfolio />
      <ParallaxSection
        title="Ready to Start Your Journey?"
        subtitle="Every tattoo tells a story. Let's create yours together with custom designs that reflect your unique personality and vision."
        ctaText="View Portfolio"
        ctaLink="#artist-portfolio"
        backgroundImage="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
      />
    </Layout>
  );
}

export default App;
