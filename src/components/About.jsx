import { motion } from "framer-motion";

const About = ({ about }) => {
  return (
    <section id="About">
      <div className="div" id="div1">

        {/* IMAGE */}
        <motion.div
          className="img-section"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <img src="/images/Hijaab-dpz.jpg" alt="profile" />
        </motion.div>

        {/* TEXT */}
        <motion.div
          className="text-section"
          id="main-heading"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2>{about.heading}</h2>

          <p>{about.para}</p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            About Me!
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};

export default About;