import React from "react";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col gap-6">
          
          {/* Top section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#home")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-2xl font-extrabold text-foreground tracking-tight hover:text-primary transition-colors"
            >
              <span className="text-primary">K</span>rys
              <span className="text-primary">.</span>
            </a>

            {/* Copyright */}
            <p className="text-muted-foreground text-base font-semibold flex items-center gap-1 justify-center">
              © {currentYear} Krys. Hecho con{" "}
              <Heart className="w-4 h-4 text-primary fill-primary" /> en Barcelona
            </p>

            {/* Navigation (hidden on mobile) */}
            <nav className="hidden md:flex flex-wrap justify-center gap-6">
              {[
                { label: "Inicio", id: "home" },
                { label: "Sobre Mí", id: "about" },
                { label: "Portfolio", id: "portfolio" },
                { label: "Servicios", id: "services" },
                { label: "Contacto", id: "contact" },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector(`#${item.id}`)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="text-base font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Powered by WeltBrave */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="flex justify-center"
          >
            <motion.div className="flex items-center space-x-3 bg-[#FFFCFC]/60 backdrop-blur-sm rounded-2xl px-4 py-3 border border-[#E33C09]/10">
              <span className="text-[#A9A9A9] text-sm font-medium">
                Powered by
              </span>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="font-bold inline-flex items-center space-x-2"
              >
                <span className="cursor-pointer text-[#E33C09]">
                  Welt<span className="text-[#454545]">Brave</span>
                </span>

                <motion.img
                  src="https://res.cloudinary.com/da6ggvegj/image/upload/v1760310551/solo_logo_nv0q0b.png"
                  alt="WeltBrave Logo"
                  className="w-5 h-5 rounded-sm"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
