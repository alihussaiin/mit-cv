import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("viser navn og alle sektioner", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { level: 1, name: "Ali Raza Hussain" })
  ).toBeInTheDocument();
  expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(6);
});

test("viser ikke telefonnummer", () => {
  const { container } = render(<App />);
  expect(container).not.toHaveTextContent(/\d{2} ?\d{2} ?\d{2} ?\d{2}/);
});

test("nedtoner projekter uden den valgte teknologi", () => {
  const { container } = render(<App />);
  const knap = screen.getByRole("button", { name: "Python" });

  userEvent.click(knap);
  expect(screen.getByText("Python er brugt i 1 projekt.")).toBeInTheDocument();
  expect(container.querySelectorAll(".nedtonet")).toHaveLength(7);

  userEvent.click(knap);
  expect(container.querySelectorAll(".nedtonet")).toHaveLength(0);
});
