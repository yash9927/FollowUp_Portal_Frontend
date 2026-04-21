import React from 'react';
import { motion } from 'framer-motion';
import { useCommunication } from '../../hooks/useCommunication';
import TemplateManager from '../../components/communication/TemplateManager';

const TemplatesPage = () => {
  const { 
    allTemplates, 
    createTemplate, 
    updateTemplate, 
    deleteTemplate 
  } = useCommunication();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 md:p-8 space-y-6"
    >
      <div className="w-full bg-white rounded-lg border border-secondary-200 shadow-sm overflow-hidden">
        <div className="w-full bg-primary-900 px-6 py-3 flex justify-between items-center">
          <div className="text-sm font-semibold text-white tracking-wide uppercase">
            Message Templates
          </div>
        </div>

        <div className="p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white">
          <div className="text-sm text-secondary-500">
            Create and manage templates for WhatsApp and email communications
          </div>
        </div>
      </div>

      <TemplateManager
        templates={allTemplates}
        onAdd={createTemplate}
        onEdit={updateTemplate}
        onDelete={deleteTemplate}
      />
    </motion.div>
  );
};

export default TemplatesPage;