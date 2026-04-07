import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders school heading and WhatsApp enquiry action", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { name: "सरस्वती शिशु मंदिर सुहावे" })
  ).toBeInTheDocument();

  expect(
    screen.getAllByRole("link", { name: /whatsapp/i }).length
  ).toBeGreaterThan(0);
});
