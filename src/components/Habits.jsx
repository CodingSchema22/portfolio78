import { motion } from "framer-motion";

const Habits = ({ habits }) => {

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const card = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="Services">

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        We Can Help Transform You
      </motion.h1>

      <motion.div
        className="tips"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {habits.map((item) => (
          <motion.div
            className="card"
            key={item.id}
            variants={card}
            whileHover={{ scale: 1.05, y: -8 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <h3>{item.heading}</h3>
            <p>{item.para}</p>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
};

export default Habits;