import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Portfolio.css';

const Portfolio = () => {
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 12,
      title: "Contemporary Home Interior",
      category: "residential",
      description: "Sophisticated residential interior with bespoke TV unit, marble-finish accents, and ambient lighting.",
      image: "/images/residential/WhatsApp Image 2026-12-19 at 13.40.03.jpeg",
      details: [
        "Category: Residential",
        "Location: Satna, M.P.",
        "Scope: Full room design, custom cabinetry, lighting"
      ]
    },
    {
      id: 13,
      title: "Luxury Bedroom Suite",
      category: "residential",
      description: "Serene residential bedroom design with upholstered headboard, wardrobe, and warm indirect lighting.",
      image: "/images/residential/WhatsApp Image 2026-12-19 at 13.40.jpeg",
      details: [
        "Category: Residential",
        "Location: Satna, M.P.",
        "Scope: Bedroom interior, wardrobe, false ceiling"
      ]
    },
    {
      id: 14,
      title: "Designer Residence",
      category: "residential",
      description: "Elegant residential space combining functional storage with modern textures and finishes.",
      image: "/images/residential/WhatsApp Image 2026-12-19 at 13.47.59.jpeg",
      details: [
        "Category: Residential",
        "Location: Satna, M.P.",
        "Scope: Interior design, custom woodwork, lighting"
      ]
    },
    {
      id: 15,
      title: "Bespoke Home Lounge",
      category: "residential",
      description: "Personalized residential lounge crafted with premium wall panels and contemporary decor.",
      image: "/images/residential/WhatsApp Image 2026-12-19 at 13.48.00.jpeg",
      details: [
        "Category: Residential",
        "Location: Satna, M.P.",
        "Scope: Lounge design, paneling, decor"
      ]
    },
    {
      id: 2,
      title: "Arzo Showroom",
      category: "commercial",
      description: "Complete commercial showroom interior design for Arzo Showroom featuring modern display lighting, custom paneling, and an inviting layout.",
      video: "/videos/arzo-showroom.mp4",
      details: [
        "Client: Arzo Showroom",
        "Category: Commercial",
        "Location: Satna, M.P.",
        "Scope: Showroom interior design, lighting, wall paneling, display units"
      ]
    },
    {
      id: 3,
      title: "Modern Modular Kitchen",
      category: "modular-kitchen",
      description: "Custom modular kitchen with sleek cabinetry, soft-close hardware, and smart corner storage.",
      image: "/images/modular-kitchen/WhatsApp Image 2026-12-19 at 13.48.39.jpeg",
      details: [
        "Category: Modular Kitchen",
        "Location: Satna, M.P.",
        "Finish: High-gloss Acrylic & Laminate",
        "Scope: Custom cabinetry, countertop, lighting, chimney & hob integration"
      ]
    },

    {
      id: 5,
      title: "L-Shaped Modular Kitchen",
      category: "modular-kitchen",
      description: "Ergonomic L-shaped modular kitchen designed for effortless workflow and maximum storage.",
      image: "/images/modular-kitchen/WhatsApp Image 2026-12-19 at 13.48.40.jpeg",
      details: [
        "Category: Modular Kitchen",
        "Location: Satna, M.P.",
        "Finish: Matte Laminate & Quartz",
        "Scope: L-shaped layout, tall unit, built-in appliances"
      ]
    },
    {
      id: 7,
      title: "Contemporary Kitchen Suite",
      category: "modular-kitchen",
      description: "Contemporary modular kitchen featuring handleless shutters, under-cabinet LED lighting, and durable finishes.",
      image: "/images/modular-kitchen/WhatsApp Image 2026-12-19 at 13.48.41.jpeg",
      details: [
        "Category: Modular Kitchen",
        "Location: Satna, M.P.",
        "Finish: Acrylic & WPC",
        "Scope: Full modular kitchen execution"
      ]
    },
    {
      id: 8,
      title: "Luxury Island Kitchen",
      category: "modular-kitchen",
      description: "Spacious modular kitchen with breakfast counter, pantry pull-outs, and premium hardware.",
      image: "/images/modular-kitchen/WhatsApp Image 2026-12-19 at 13.48.42.jpeg",
      details: [
        "Category: Modular Kitchen",
        "Location: Satna, M.P.",
        "Finish: UV-Marble & Acrylic",
        "Scope: Island counter, pantry unit, overhead cabinets"
      ]
    },
    {
      id: 9,
      title: "Compact Smart Kitchen",
      category: "modular-kitchen",
      description: "Smartly organized compact modular kitchen maximizing every inch with pull-out baskets and tall storage.",
      image: "/images/modular-kitchen/WhatsApp Image 2026-12-19 at 13.48.43.jpeg",
      details: [
        "Category: Modular Kitchen",
        "Location: Satna, M.P.",
        "Finish: Textured Laminate",
        "Scope: Base & wall units, cutlery organizers"
      ]
    },
    {
      id: 16,
      title: "Makeover Salon Interior",
      category: "makeover-salon",
      description: "Complete salon interior transformation featuring modern styling stations, ambient mirror lighting, and sleek wall finishes.",
      video: "/images/makeover-salon/WhatsApp Video 2026-12-19 at 14.14.26.mp4",
      details: [
        "Category: Makeover Salon",
        "Location: Satna, M.P.",
        "Scope: Full salon interior, lighting, mirrors & stations"
      ]
    },
    {
      id: 17,
      title: "Makeover Salon Walkthrough",
      category: "makeover-salon",
      description: "Walkthrough of the finished Makeover Salon space showcasing custom paneling, ceiling work, and reception area.",
      video: "/images/makeover-salon/WhatsApp Video 2026-12-19 at 14.14.33.mp4",
      details: [
        "Category: Makeover Salon",
        "Location: Satna, M.P.",
        "Scope: Reception, paneling, false ceiling & lighting"
      ]
    },
    {
      id: 18,
      title: "Exterior Elevation Design",
      category: "exterior-elevation",
      description: "Modern exterior elevation featuring contemporary architectural lines, exterior lighting, and durable facade finishes.",
      video: "/videos/exterior-elevation.mp4",
      details: [
        "Category: Exterior Elevation",
        "Location: Satna, M.P.",
        "Scope: Facade design, exterior lighting, cladding & elevation"
      ]
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      transition: { ease: 'easeInOut' }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.div 
      className="portfolio-page"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <div className="page-header">
        <div className="container">
          <motion.h1 variants={itemVariants}>Our Portfolio</motion.h1>
          <motion.p variants={itemVariants}>
            Explore our diverse range of successful interior design projects.
          </motion.p>
        </div>
      </div>

      <div className="portfolio-container container">
        <motion.div 
          className="filter-buttons"
          variants={itemVariants}
        >
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={filter === 'residential' ? 'active' : ''} 
            onClick={() => setFilter('residential')}
          >
            Residential
          </button>
          <button 
            className={filter === 'commercial' ? 'active' : ''} 
            onClick={() => setFilter('commercial')}
          >
            Commercial
          </button>
          <button 
            className={filter === 'modular-kitchen' ? 'active' : ''} 
            onClick={() => setFilter('modular-kitchen')}
          >
            Modular Kitchen
          </button>
          <button 
            className={filter === 'makeover-salon' ? 'active' : ''} 
            onClick={() => setFilter('makeover-salon')}
          >
            Makeover Salon
          </button>
          <button 
            className={filter === 'exterior-elevation' ? 'active' : ''} 
            onClick={() => setFilter('exterior-elevation')}
          >
            Exterior Elevation
          </button>
        </motion.div>

        <motion.div 
          className="projects-grid"
          layout
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div 
                className="project-item"
                key={project.id}
                layoutId={`project-container-${project.id}`}
                variants={itemVariants}
                onClick={() => setSelectedId(project.id)}
                whileHover={{ 
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <motion.div 
                  className="project-image"
                  layoutId={`project-image-${project.id}`}
                >
                  {project.video ? (
                    <video
                      src={project.video}
                      controls
                      muted
                      loop
                      playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <img src={project.image} alt={project.title} />
                  )}
                </motion.div>
                <motion.div 
                  className="project-content"
                  layoutId={`project-content-${project.id}`}
                >
                  <h3>{project.title}</h3>
                  <p className="project-category">{project.category.toUpperCase()}</p>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div 
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
          >
            <motion.div 
              className="project-modal"
              layoutId={`project-container-${selectedId}`}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button 
                className="close-button"
                onClick={() => setSelectedId(null)}
              >
                &times;
              </motion.button>
              
              {projects.filter(p => p.id === selectedId).map((project) => (
                <div className="project-detail" key={project.id}>
                  <motion.div 
                    className="project-detail-image"
                    layoutId={`project-image-${project.id}`}
                  >
                    {project.video ? (
                    <video
                      src={project.video}
                      controls
                      muted
                      loop
                      playsInline
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <img src={project.image} alt={project.title} />
                  )}
                  </motion.div>
                  
                  <motion.div 
                    className="project-detail-content"
                    layoutId={`project-content-${project.id}`}
                  >
                    <h2>{project.title}</h2>
                    <p className="project-category">{project.category.toUpperCase()}</p>
                    <p className="project-description">{project.description}</p>
                    
                    <div className="project-specs">
                      <h4>Project Details:</h4>
                      <ul>
                        {project.details.map((detail, index) => (
                          <li key={index}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Portfolio;
