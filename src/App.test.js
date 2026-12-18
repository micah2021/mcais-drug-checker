import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the MCAIS landing page", () => {
  render(<App />);
  expect(screen.getByText(/Nigeria's first/i)).toBeInTheDocument();
  expect(screen.getByText(/not a substitute for professional medical advice/i)).toBeInTheDocument();
});
