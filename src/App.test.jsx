import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";
import { MemoryRouter } from "react-router-dom";

describe("App Componnent", () => {
  it("renders successfully", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(document.body).toBeInTheDocument();
  });
});
