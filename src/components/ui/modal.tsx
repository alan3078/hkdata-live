"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WelcomeModal({ isOpen, onClose }: WelcomeModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card border rounded-lg shadow-lg p-6 max-w-md mx-4 w-full">
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </Button>

        {/* Content */}
        <div className="text-center space-y-4">
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">
              HK DataFlow
            </h1>
            <h2 className="text-lg text-muted-foreground">
              香港政府開放數據視覺化平台
            </h2>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            整合香港政府開放數據，透過視覺化圖表呈現，讓數據更易理解
          </p>

          <div className="pt-4">
            <Button onClick={onClose} className="w-full">
              開始使用
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function useWelcomeModal() {
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('hasSeenWelcome');
    }
    return false;
  });

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('hasSeenWelcome', 'true');
  };

  return { isOpen, handleClose };
}
