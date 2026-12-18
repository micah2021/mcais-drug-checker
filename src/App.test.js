import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("renders the MCAIS landing page", () => {
  render(<App />);
  expect(screen.getByText(/Nigeria's first/i)).toBeInTheDocument();
  expect(screen.getByText(/not a substitute for professional medical advice/i)).toBeInTheDocument();
});

test("renders the medical disclaimer in the checker", () => {
  render(<App />);
  fireEvent.click(screen.getByText(/Start for free/i));
  expect(screen.getByText(/Medical disclaimer:/i)).toBeInTheDocument();
  expect(screen.getByText(/Do not start or stop/i)).toBeInTheDocument();
});
