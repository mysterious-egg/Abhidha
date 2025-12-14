import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="h-screen bg-dark-bg flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 w-full">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-1 md:order-1 flex justify-center"
          >
            <div className="relative w-80 h-80 sm:w-[450px] sm:h-[450px] md:w-[500px] md:h-[500px] flex items-center justify-center">
              <img
                src="/assets/images/profilepicture.jpeg"
                alt="Abby - Photographer"
                className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
              />
              
              {/* Circular Text Wrapper - Outside the Image */}
              <svg 
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="-20 -20 240 240"
                style={{ overflow: 'visible' }}
              >
                <defs>
                  <path
                    id="circlePath"
                    d="M 100, 100 m -95, 0 a 95,95 0 1,1 190,0 a 95,95 0 1,1 -190,0"
                  />
                </defs>
                <text className="text-[9px] sm:text-[10px] fill-white/70 font-light tracking-[0.1em] uppercase" style={{ letterSpacing: '0.1em' }}>
                  <textPath href="#circlePath" startOffset="2%">
                    Put a camera on me and suddenly the world understands aesthetics
                  </textPath>
                </text>
              </svg>
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="order-2 md:order-2 space-y-4"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              About me
            </h2>

            <div className="space-y-3 text-white/85 text-sm sm:text-base leading-relaxed font-light max-h-[60vh] overflow-y-auto scrollbar-thin pr-4">
              <p>
                I'm Abby, the photographer people call when they want more than just pictures.
                With 7+ years behind the camera and a master's from Jamia, I've lived through fashion chaos, BTS magic, film set madness, portraits with soul, and digital marketing that actually looks alive.
              </p>

              <p>
                I thrive on energy bold, elegant, cinematic energy, the kind that turns simple moments into frames people remember.
                My work has its own vibe a little mysterious, a lot creative, and always fun.
                Maybe it's my eye for detail… maybe it's my obsession with storytelling… or maybe it's just that I refuse to deliver anything less than exceptional.
              </p>

              <p>
                If you're here, you're probably looking for someone passionate, intuitive, and honestly someone who can do the job better.
                Lucky you.
                That happens to be my speciality.
              </p>

              <p className="pt-4">
                Let's create something unforgettable, together.
                If you want visuals that feel bold, elegant, and alive, you're in the right place.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
