import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import userEvent from '@testing-library/user-event';
import ContentBox from '../components/ContentBox';
import { useTextStore } from '../store/textStore';
import { useModalStore } from '../store/modalStore';

const resetStore = () => {
  useTextStore.setState({
    list: [],
    deletedList: []
  });
  useModalStore.setState({
    isVisible: false,
  });
}

const mockList = [{ timestamp: 1234, value: 'text1'}];

describe('ContentBox', () => {
  beforeEach(() => {
    resetStore();
  });
  it('no items in list', () => {
    render(<ContentBox />);
    const listItems = screen.queryAllByRole('listitem');
    expect(listItems).toHaveLength(0);
  });
  it('items in list', () => {
    useTextStore.setState({ list: mockList });
    render(<ContentBox />);
    const listItems = screen.queryAllByRole('listitem');
    expect(listItems).toHaveLength(1);
  })
  it('double click on list item - should be deleted', async() => {
    useTextStore.setState({ list: mockList });
    render(<ContentBox />);
    // get the only li in the list
    const listItem = screen.queryAllByRole('listitem');
    // double click -> should be removed
    await userEvent.dblClick(listItem[0]);
    // check deleted list
    const listRemoved = useTextStore.getState().deletedList;
    expect(listRemoved).toHaveLength(1);
  })
  it('button add', () => {
    render(<ContentBox />);
    const button = screen.getByTitle(/add/i);
    expect(button).toBeInTheDocument();
  });
  it('button delete', () => {
    render(<ContentBox />);
    const button = screen.getByTitle(/delete/i);
    expect(button).toBeInTheDocument();
  });
  it('add clickable', async() => {
    render(<ContentBox />);
    const button = screen.getByTitle(/add/i);
    await userEvent.click(button);
  })
  it('add clickable - add item to list message shown', async() => {
    render(<ContentBox />);
    const button = screen.getByTitle(/add/i);
    await userEvent.click(button);
    const updatedModalState = useModalStore.getState().isVisible;
    expect(updatedModalState).toBe(true);
  })
  it('delete clickable', async() => {
    render(<ContentBox />);
    const button = screen.getByTitle(/delete/i);
    await userEvent.click(button);
  })
  it('delete clickable - not elements selected - error message shown', async() => {
    render(<ContentBox />);
    const button = screen.getByTitle(/delete/i);
    await userEvent.click(button);
    expect(screen.getByText(/Must select an item to delete it/i)).toBeInTheDocument();
  })
  it('delete clickable - elements selected - error message shown', async() => {
    useTextStore.setState({ list: mockList });
    render(<ContentBox />);
    // get the only li in the list
    const listItem = screen.queryAllByRole('listitem');
    await userEvent.click(listItem[0]);
    //click on delete, now is selected, we can press it
    const button = screen.getByTitle(/delete/i);
    await userEvent.click(button);
    //no message should be shown (was selected before)
    expect(screen.queryByText(/Must select an item to delete it/i)).not.toBeInTheDocument();
    //check state
    const listRemoved = useTextStore.getState().deletedList;
    expect(listRemoved).toHaveLength(1);
  })
  it('restore not clickable - no items to restore', async() => {
    render(<ContentBox />);
    const button = screen.getByTitle(/restore/i);
    expect(button).toBeDisabled();
  })
  it('restore clickable - items to restore', () => {
    useTextStore.setState({ deletedList: mockList });
    render(<ContentBox />);
    const button = screen.getByTitle(/restore/i);
    expect(button).not.toBeDisabled();
  })
  it('restore item', async() => {
    //put elements to be restored
    useTextStore.setState({ deletedList: mockList });
    render(<ContentBox />);
    //if there is any element to be restored, button enabled
    const buttonBefore = screen.getByTitle(/restore/i);
    expect(buttonBefore).not.toBeDisabled();
    //press button
    await userEvent.click(buttonBefore);
    //state must have been changed
    const newList = useTextStore.getState().list;
    const newDeletedList = useTextStore.getState().deletedList;
    expect(newList).toHaveLength(1);
    expect(newDeletedList).toHaveLength(0);
    // and now button must be disabled
    const buttonAfter = screen.getByTitle(/restore/i);
    expect(buttonAfter).toBeDisabled();
  })
});