import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import userEvent from '@testing-library/user-event';
import Modal from '../components/Modal';
import { useTextStore } from '../store/textStore';
import { useModalStore } from '../store/modalStore';

const resetStore = () => {
  useTextStore.setState({
    list: [],
    deletedList: []
  });
  useModalStore.setState({
    isVisible: true,
  });
}

const mockList = [{ timestamp: 1234, value: 'text1'}];

describe('Modal', () => {
  beforeEach(() => {
    resetStore();
  });
  it('header', () => {
    render(<Modal />);
    expect(screen.getByText(/add item to list/i)).toBeInTheDocument();
  })
  it('input', () => {
    render(<Modal />);
    const input = screen.getAllByRole('textbox');
    expect(input).toHaveLength(1);
  })
  it('input - right placeholder', async() => {
    render(<Modal />);
    const input = await screen.getByPlaceholderText(/type the text here/i);
    expect(input).toBeInTheDocument();
  })
  it('buttons - must be two', () => {
    render(<Modal />);
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toBeEnabled();
    expect(buttons[1]).toBeEnabled();
  })
  it('cancel - is clickable and changes store', async() => {
    render(<Modal />);
    const button = screen.getByTitle(/cancel/i);
    await userEvent.click(button);
    const showModal = useModalStore.getState().isVisible;
    expect(showModal).toBe(false);
  })
  it('add - empty string', async() => {
    render(<Modal />);
    const button = screen.getByTitle(/add/i);
    await userEvent.click(button);
    expect(screen.getByText(/empty value/i)).toBeInTheDocument();
  })
  it('add - string - repeated', async() => {
    useTextStore.setState({ list: mockList });
    render(<Modal />);
    const button = screen.getByTitle(/add/i);
    const input = await screen.getByPlaceholderText(/type the text here/i);
    await userEvent.type(input, 'text1')
    await userEvent.click(button);
    //should show a message - Already recorded value
    expect(screen.getByText(/Already recorded value/i)).toBeInTheDocument();
  })
  it('add - string - not repeated', async() => {
    render(<Modal />);
    const button = screen.getByTitle(/add/i);
    const input = await screen.getByPlaceholderText(/type the text here/i);
    await userEvent.type(input, 'text1')
    await userEvent.click(button);
    //check states
    const list = useTextStore.getState().list;
    const showModal = useModalStore.getState().isVisible;
    expect(list).toHaveLength(1);
    expect(showModal).toBe(false);
  })
})