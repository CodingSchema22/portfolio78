import { motion } from "framer-motion";

const Hero = ({ home1, Connect }) => {

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="Home">
      <motion.div
        className="div"
        variants={container}
        initial="hidden"
        animate="show"
      >

        {/* TEXT SECTION */}
        <motion.div className="text-section" id="main-heading" variants={item}>
          <motion.h2 variants={item}>Hi,</motion.h2>

          <motion.h2 variants={item}>
            {home1.heading1}
          </motion.h2>

          <motion.button
            variants={item}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            Connect With
          </motion.button>

          {/* CARDS */}
          <div className="info">
            {Connect.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  id="cards"
                  key={item.id}
                  variants={item}
                  whileHover={{
                    scale: 1.1,
                    y: -5
                  }}
                >
                  <Icon className="icon" />
                  <h3>{item.name}</h3>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* IMAGE SECTION */}
        <motion.div
          className="img-section"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.img
            src="/images/download-_3_.jpg"
            alt="profile"
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut"
            }}
          />
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;