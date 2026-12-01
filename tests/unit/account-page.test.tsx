import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import AccountPage from "@/app/account/page";

describe("AccountPage", () => {
  it("shows the profile and available cashback in the header card", () => {
    render(<AccountPage />);
    const hero = screen.getByTestId("account-hero");
    expect(within(hero).getByTestId("profile-name")).toHaveTextContent("Jordan Rivera");
    expect(within(hero).getByTestId("cashback-balance")).toHaveTextContent(/^\$\d/);
    expect(within(hero).getByText(/Next payout/)).toBeInTheDocument();
  });

  it("groups all eight shopping statistics under one heading", () => {
    render(<AccountPage />);
    const stats = screen.getByRole("region", { name: "Shopping statistics" });
    expect(within(stats).getByTestId("stat-total-trips")).toHaveTextContent("11");
    expect(within(stats).getByTestId("stat-top-store")).toHaveTextContent("Best Buy");
    expect(within(stats).getAllByTestId(/^stat-/)).toHaveLength(7);
    expect(within(stats).getByText("Payout method")).toBeInTheDocument();
  });

  it("lists active offers in their own section", () => {
    render(<AccountPage />);
    const offers = screen.getByRole("region", { name: "Active cashback offers" });
    expect(within(offers).getByTestId("no-active-offers")).toBeInTheDocument();
  });

  it("never sets a fixed width that could overflow narrow screens", () => {
    const { container } = render(<AccountPage />);
    expect(container.innerHTML).not.toMatch(/\bw-\[\d+px\]|\bmin-w-\[\d+px\]/);
  });
});
