import { create } from 'zustand';

interface ModalState {
  isVisible: boolean;
  showModal: () => void;
  hideModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  isVisible: false,
  showModal: () => set({ isVisible: true }),
  hideModal: () => set({ isVisible: false }),
}))