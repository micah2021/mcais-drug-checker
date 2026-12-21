import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  localStorage.removeItem("mcais-language");
});

test("renders the MCAIS landing page", () => {
  render(<App />);
  expect(screen.getByText(/Nigeria's first/i)).toBeInTheDocument();
  expect(screen.getByText(/not a substitute for professional medical advice/i)).toBeInTheDocument();
});

test("opens the sign-in modal from the landing page", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Get Started Free" }));
  fireEvent.click(screen.getByRole("button", { name: "Sign in / Subscribe" }));
  expect(screen.getByText("Email address")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("you@email.com")).toBeInTheDocument();
});

test("opens the drug checker", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /Start for free/i }));
  expect(screen.getByText(/Check drug interaction/i)).toBeInTheDocument();
});

test("renders the checker after starting", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /Start for free/i }));
  expect(screen.getByRole("button", { name: /Check interaction/i })).toBeInTheDocument();
});
