import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware'

export type CustomText = {
  timestamp: number;
  value: string;
}

interface TextState {
  list: CustomText[];
  deletedList: CustomText[];
  addItem: (item: string) => void;
  deleteItem: (item: CustomText) => void;
  restoreItem: () => void;
}

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const useTextStore = create<TextState>()(
  persist(
    (set, get) => ({
      list: [],
      deletedList: [],
      addItem: (item: string) => {
        const datedItem = { timestamp: Date.now(), value: item };
        const newList = [...get().list, datedItem];
        const newDeletedList = get().deletedList.filter((el) => el.value !== item);
        set({ list: newList, deletedList: newDeletedList });
      },
      deleteItem: async(item: CustomText) => {
        const filterList = get().list.filter((el) => el.timestamp !== item.timestamp);
        let currentMilliSecond = Date.now();
        if (get().deletedList.find(item => item.timestamp === currentMilliSecond)) {
          await delay(1);
          currentMilliSecond = Date.now();
        }
        const updateDeletedItem = { timestamp: currentMilliSecond, value: item.value };
        const updatedDeletedList = [ updateDeletedItem, ...get().deletedList ];
        set({ list: filterList, deletedList: updatedDeletedList });
      },
      restoreItem: () => {
        const currentDeletedList = get().deletedList;
        if (currentDeletedList.length) {
          const shiftItem = currentDeletedList.shift();
          if (shiftItem) {
            const updatedList = [...get().list, shiftItem];
            set({ list: updatedList, deletedList: [...currentDeletedList] });
          }
        }
      }
    }),
    {
      name: 'strings-storage',
      storage: createJSONStorage(() => localStorage),
    }
  ),
)