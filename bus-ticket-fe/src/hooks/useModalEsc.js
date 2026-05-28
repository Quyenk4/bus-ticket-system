import { useEffect } from 'react';

const useModalEsc = (isOpen, onClose) => {
  useEffect(() => {
    const handleEsc = (event) => {
      if (isOpen && event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);
};

export default useModalEsc;
