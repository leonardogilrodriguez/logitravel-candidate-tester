import { useTextStore, type CustomText } from "../../store/textStore";
import { useModalStore } from "../../store/modalStore";
import { useState } from "react";
import UndoIcon from "./UndoIcon";

const Container = () => {
  const  { list, deletedList, deleteItem, restoreItem } = useTextStore();
  const { showModal } = useModalStore();
  const [ selectedItems, setSelectedItems] = useState<CustomText[]>([]);
  const [ error, setError] = useState<string | null>();

  const toggleString = (item: CustomText) => {
    const foundItem = selectedItems.find((elem) => elem.timestamp === item.timestamp);
    if (foundItem) {
      const finalItems = selectedItems.filter((elem) => elem.timestamp !== item.timestamp);
      setSelectedItems(finalItems);
    }
    else {
      const newSelectedItems = [...selectedItems, item];
      setSelectedItems(newSelectedItems);
    }
  };

  const deleteFromList = () => {
    if (selectedItems.length === 0) {
      setError('Must select an item to delete it');
      return;
    }
    selectedItems.forEach((item: CustomText) => {
      deleteItem(item);
    })
    setSelectedItems([]);
    setError(null);
  }

  const deleteDoubleClick = (item: CustomText) => {
    deleteItem(item);
    setError(null);
  }

  const includedItem = (item: CustomText) => {
    return selectedItems.find(elem => elem.timestamp === item.timestamp);
  }

  const restoreItems = () => {
    restoreItem();
    setError(null);
  }

  return (<div className="mainBox">
    <h1>This is a technical proof</h1>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    <ul className="textWrapper">
    {
      list.map((item: CustomText) => <li key={item.timestamp} className={(includedItem(item))? 'selected': ''} onClick={() => toggleString(item)} onDoubleClick={() => deleteDoubleClick(item)}>{item.value}</li>)
    }
    </ul>
    {
      error && <p className="errorMessage">{error}</p>
    }
    <div className="buttonSection">
      <div className="leftSide">
        <button className='buttonSecondary' name="restore" title="restore" onClick={restoreItems} disabled={deletedList.length === 0}><UndoIcon /></button>
        <button className='buttonSecondary' name="delete" title="delete" onClick={deleteFromList}>Delete</button>
      </div>
      <div className="rightSide">
        <button className='buttonPrimary' name="add" title="add" onClick={showModal}>Add</button>
      </div>
    </div>
  </div>)
}

export default Container;