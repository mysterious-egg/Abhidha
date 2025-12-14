import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState(''); // 'success', 'error', or ''

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('');

    try {
      const response = await fetch('https://formspree.io/f/mvgeywlv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="h-screen bg-dark-bg flex items-center overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight mb-4">
            Let's work together
          </h2>

          {/* Subtext */}
          <p className="text-white/70 text-base sm:text-lg font-light leading-relaxed mb-12 max-w-2xl">
            If you're reaching out, you probably have something interesting in mind.
            Tell me what you're looking for, and let's see where it goes.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
            {/* Name Field */}
            <div>
              <input
                type="text"
                name="name"
                value={formState.name}
                onChange={handleChange}
                placeholder="Name"
                required
                className="w-full bg-transparent border-b border-white/20 py-3 px-0 text-white placeholder-white/40 focus:border-white/60 focus:outline-none transition-colors duration-300 font-light"
              />
            </div>

            {/* Email Field */}
            <div>
              <input
                type="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="w-full bg-transparent border-b border-white/20 py-3 px-0 text-white placeholder-white/40 focus:border-white/60 focus:outline-none transition-colors duration-300 font-light"
              />
            </div>

            {/* Message Field */}
            <div>
              <textarea
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Message"
                required
                rows="4"
                className="w-full bg-transparent border-b border-white/20 py-3 px-0 text-white placeholder-white/40 focus:border-white/60 focus:outline-none transition-colors duration-300 resize-none font-light"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="text-white font-light tracking-wider uppercase text-sm px-8 py-3 border border-white/30 hover:border-white/60 hover:bg-white/5 transition-all duration-300"
              >
                Send it
              </button>
            </div>

            {/* Status Messages */}
            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white/70 text-sm font-light mt-4"
              >
                Got the message. I'll get back to you soon.
              </motion.p>
            )}

            {status === 'error' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white/70 text-sm font-light mt-4"
              >
                Something went wrong. Try again.
              </motion.p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
