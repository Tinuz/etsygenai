'use client'

/**
 * Modal for user to input API keys
 * Ensures keys are available for the AI services
 */
import React, { useState, useEffect } from 'react';
import { Key, Lock, Eye, EyeOff, Save, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface APIKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (keys: { openRouter: string; fal: string }) => void;
  initialKeys: { openRouter: string; fal: string };
}

export function APIKeyModal({ isOpen, onClose, onSave, initialKeys }: APIKeyModalProps) {
  const [openRouterKey, setOpenRouterKey] = useState(initialKeys.openRouter);
  const [falKey, setFalKey] = useState(initialKeys.fal);
  const [showKeys, setShowKeys] = useState(false);

  useEffect(() => {
    if (isOpen) {
        setOpenRouterKey(initialKeys.openRouter);
        setFalKey(initialKeys.fal);
    }
  }, [isOpen, initialKeys]);

  const handleSave = () => {
    onSave({ openRouter: openRouterKey, fal: falKey });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-background w-full max-w-md rounded-xl shadow-lg border border-border overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
            <h3 className="font-semibold flex items-center gap-2">
              <Key className="w-4 h-4 text-primary" />
              API Configuration
            </h3>
            <button onClick={onClose} className="p-1 hover:bg-muted rounded-full transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          
          <div className="p-6 space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              To use this demo, please provide your own API keys. 
              Keys are stored locally in your browser memory.
            </p>
            
            <div className="space-y-3">
              <label className="block text-sm font-medium">OpenRouter Key (for Text)</label>
              <div className="relative">
                <input
                  type={showKeys ? "text" : "password"}
                  value={openRouterKey}
                  onChange={(e) => setOpenRouterKey(e.target.value)}
                  className="w-full pl-3 pr-10 py-2 rounded-md border border-input bg-background text-sm focus:ring-2 focus:ring-ring focus:outline-none"
                  placeholder="sk-or-..."
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium">Fal.ai Key (for Images)</label>
              <div className="relative">
                <input
                  type={showKeys ? "text" : "password"}
                  value={falKey}
                  onChange={(e) => setFalKey(e.target.value)}
                  className="w-full pl-3 pr-10 py-2 rounded-md border border-input bg-background text-sm focus:ring-2 focus:ring-ring focus:outline-none"
                  placeholder="key-..."
                />
              </div>
            </div>

            <button 
                onClick={() => setShowKeys(!showKeys)}
                className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 mt-2"
            >
                {showKeys ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                {showKeys ? "Hide Keys" : "Show Keys"}
            </button>
          </div>

          <div className="p-4 border-t border-border bg-muted/10 flex justify-end gap-2">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium hover:underline text-muted-foreground"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save Configuration
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
