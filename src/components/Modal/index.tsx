import { useRef, useState } from "react";
import { useModalStore } from "../../store/modalStore";
import { useTextStore, type CustomText } from "../../store/textStore";

const ModalForm = () => {
  const [ error, setError ] = useState<string | null>(null);
  const { isVisible, hideModal } = useModalStore();
  const { list, addItem } = useTextStore();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputRef.current) {
      const value = inputRef.current.value.trim();
      if (value === '') {
        setError('Empty value');
        return;
      }

      const found = list.find((item: CustomText) => item.value === value);
      if (found) {
        setError('Already recorded value');
        return;
      }

      addItem(value);
      inputRef.current.value = '';
      setError(null);
      hideModal();
    }
  };

  const handleCancel = () => {
    hideModal();
    setError(null);
  }

  if (isVisible) {
    return (<>
      <div className="overlay fade-in">
      </div>
      <form onSubmit={handleSubmit} className="mainBox formBox slide-in">
        <p>Add item to list</p>
        <input ref={inputRef} id={'textId'} type="text" placeholder="Type the text here..." autoComplete="off"></input>
        {
          error && <p className="errorMessage">{error}</p>
        }
        <div>
          <button type="submit" title="Add Text" className="buttonPrimary">Add</button>
          <button type="button" title="Cancel" className="buttonSecondary" onClick={handleCancel}>Cancel</button>
        </div>
      </form>
    </>)
  }

  return null;
}

export default ModalForm;