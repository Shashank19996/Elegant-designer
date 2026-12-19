import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    },
    exit: {
      opacity: 0,
      transition: { ease: 'easeInOut' }
    }
  };

  const childVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.div 
      className="about-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="page-header">
        <div className="container">
          <motion.h1 variants={childVariants}>About Us</motion.h1>
          <motion.p variants={childVariants}>
            Learn more about our company and our passion for interior design.
          </motion.p>
        </div>
      </div>

      <div className="about-container container">
        <motion.div 
          className="about-section"
          variants={childVariants}
        >
          <div className="about-content">
            <h2>Our Story</h2>
            <p>Our team has over 3 years of experience in the construction and interior design industry. We are licensed and insured, and we have a proven track record of success. Founded in 2024 by Shashank Shrivastava and Vishal Shrivastava, Elegant Designer has established itself as a premier interior design firm known for creating sophisticated, functional, and personalized spaces. Our team of passionate designers combines creativity with technical expertise to deliver exceptional results for every client.</p>
            <p>We believe that great design should be accessible to everyone and that your space should tell your unique story. Whether we're designing a cozy family home or a dynamic corporate office, we approach each project with the same level of dedication and attention to detail.</p>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1800&q=80" alt="Our studio" />
          </div>
        </motion.div>

        <motion.div 
          className="values-section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2>Our Values</h2>
          <div className="values-grid">
            <motion.div 
              className="value-item"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <h3>Client-Focused Approach</h3>
              <p>We listen carefully to our clients' needs and preferences, ensuring that the final design reflects their personality and lifestyle.</p>
            </motion.div>
            
            <motion.div 
              className="value-item"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h3>Creativity & Innovation</h3>
              <p>We push the boundaries of design, constantly seeking new solutions and fresh perspectives to create unique spaces.</p>
            </motion.div>
            
            <motion.div 
              className="value-item"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <h3>Quality & Attention to Detail</h3>
              <p>From the initial concept to the final installation, we pay meticulous attention to every detail, ensuring exceptional quality throughout.</p>
            </motion.div>
            
            <motion.div 
              className="value-item"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <h3>Sustainability</h3>
              <p>We are committed to incorporating sustainable practices and materials into our designs whenever possible.</p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default About;
