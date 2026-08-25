import { fireEvent, render, screen } from '@testing-library/react-native';

import App from '../App';

describe('App', () => {
  it('renders the seeded tasks and remaining count', async () => {
    await render(<App />);
    expect(screen.getByText('Ship the Cloud Agent environment')).toBeTruthy();
    expect(screen.getByTestId('remaining-count').props.children.join('')).toBe('1 task remaining');
  });

  it('adds a new task through the input', async () => {
    await render(<App />);
    await fireEvent.changeText(screen.getByTestId('new-task-input'), 'Record a demo');
    await fireEvent.press(screen.getByTestId('add-task-button'));

    expect(screen.getByText('Record a demo')).toBeTruthy();
    expect(screen.getByTestId('remaining-count').props.children.join('')).toBe('2 tasks remaining');
  });

  it('toggles a task as complete and updates the remaining count', async () => {
    await render(<App />);
    await fireEvent.press(screen.getByLabelText('Toggle Ship the Cloud Agent environment'));
    expect(screen.getByTestId('remaining-count').props.children.join('')).toBe('0 tasks remaining');
  });
});
