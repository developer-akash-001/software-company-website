const Navbar = () => {
    const scrollToSection = (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
  
      const yOffset = -80; // navbar height
      const y =
        el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  
      window.scrollTo({ top: y, behavior: "smooth" });
    };
  
    return (
      <nav className="fixed w-full z-50 backdrop-blur-lg bg-black/70 border-b border-white/10 text-white p-4 flex justify-between">
        
        <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
          Maan Software
        </h1>
  
        <div className="space-x-6 hidden md:flex">
          <button onClick={() => scrollToSection("home")} className="hover:text-purple-400">
            Home
          </button>
  
          <button onClick={() => scrollToSection("services")} className="hover:text-purple-400">
            Services
          </button>
  
          <button onClick={() => scrollToSection("clients")} className="hover:text-purple-400">
            Clients
          </button>
  
          <button onClick={() => scrollToSection("contact")} className="hover:text-purple-400">
            Contact
          </button>
        </div>
  
      </nav>
    );
  };
  
  export default Navbar;