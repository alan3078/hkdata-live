"use client";

import { WelcomeModal, useWelcomeModal } from "@/components/ui/modal";

export function WelcomeWrapper() {
  const { isOpen, handleClose } = useWelcomeModal();
  
  return <WelcomeModal isOpen={isOpen} onClose={handleClose} />;
}
