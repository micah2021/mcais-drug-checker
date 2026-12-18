import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  localStorage.removeItem("mcais-language");
});

test("switches the landing page language", () => {
  localStorage.removeItem("mcais-language");
  render(<App />);
  fireEvent.change(screen.getByLabelText("Select language"), { target: { value: "ha" } });
  expect(screen.getByRole("button", { name: "Shiga" })).toBeInTheDocument();
  expect(screen.getAllByText(/Fara Kyauta/i).length).toBeGreaterThan(0);
});

test("renders the MCAIS landing page", () => {
  render(<App />);
  expect(screen.getByText(/Nigeria's first/i)).toBeInTheDocument();
  expect(screen.getByText(/not a substitute for professional medical advice/i)).toBeInTheDocument();
});

test("opens the sign-in modal from the landing page", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
  expect(screen.getByText("Email address")).toBeInTheDocument();
  expect(screen.getByPlaceholderText("you@email.com")).toBeInTheDocument();
});

test("opens the checker with translated labels", () => {
  localStorage.removeItem("mcais-language");
  render(<App />);
  fireEvent.change(screen.getByLabelText("Select language"), { target: { value: "ha" } });
  fireEvent.click(screen.getAllByRole("button", { name: "Fara Kyauta" })[0]);
  expect(screen.getByText(/Bincika.*magunguna/i)).toBeInTheDocument();
});

test("renders the medical disclaimer in the checker", () => {
  render(<App />);
  fireEvent.click(screen.getByText(/Start for free/i));
  expect(screen.getByText(/Medical disclaimer:/i)).toBeInTheDocument();
  expect(screen.getByText(/Do not start or stop/i)).toBeInTheDocument();
});
