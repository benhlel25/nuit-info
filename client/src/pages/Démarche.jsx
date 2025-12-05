import React from 'react';
import { motion } from 'framer-motion';

const Démarche = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex justify-center items-center"
    >
      <h1 className="text-4xl font-bold">Bienvenue sur la page Démarche</h1>
    </motion.div>
  );
}

export default Démarche;
