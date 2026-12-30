import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SecretlyBloom } from "../src/components/SecretlyBloom";
import { playHorrorSound } from "../src/lib/horrorSound";

const stop = vi.fn();
const setMuted = vi.fn();

vi.mock("../src/lib/horrorSound", () => ({
  playHorrorSound: vi.fn(() => ({ stop, setMuted })),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe("Secretly Bloom flow", () => {
  it("shows the intro with both buttons and the pixel bunny", () => {
    render(<SecretlyBloom />);
    expect(screen.getByRole("heading", { name: /Ehh halloo/i })).toBeTruthy();
    expect(screen.getByText(/Aku sebenarnya mau bilang sesuatu ke kamu/i)).toBeTruthy();
    expect(screen.getByText(/Can I tell you something\?/i)).toBeTruthy();
    expect(screen.getByRole("button", { name: /Yess, tell me!/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Apaa emangnya\?/i })).toBeTruthy();
    expect(screen.getAllByAltText(/pixel-art bunny/i).length).toBeGreaterThan(0);
    // Momo is not present until the hidden ending triggers.
    expect(screen.queryByAltText(/Momo/i)).toBeNull();
  });

  it.each(["Yess, tell me!", "Apaa emangnya?"])(
    'transitions from intro to confession via "%s"',
    async (buttonName) => {
      const user = userEvent.setup();
      render(<SecretlyBloom />);
      await user.click(screen.getByRole("button", { name: buttonName }));
      expect(screen.getByRole("heading", { name: /dear you/i })).toBeTruthy();
      expect(screen.getByText(/I think I might have a little crush on you\./i)).toBeTruthy();
      expect(screen.getByPlaceholderText("Type your honest response here...")).toBeTruthy();
      expect(screen.getByRole("button", { name: /Send my response/i })).toBeTruthy();
    }
  );

  it("submits with the button and shows the happy ending", async () => {
    const user = userEvent.setup();
    render(<SecretlyBloom />);
    await user.click(screen.getByRole("button", { name: /Yess, tell me!/i }));
    const input = screen.getByPlaceholderText("Type your honest response here...");
    await user.type(input, "Yesss aku juga suka kamu <3");
    await user.click(screen.getByRole("button", { name: /Send my response/i }));
    expect(screen.getByRole("heading", { name: /mutual/i })).toBeTruthy();
    expect(screen.queryByAltText(/Momo/i)).toBeNull();
  });

  it("submits with Enter and shows the confused ending, with retry working", async () => {
    const user = userEvent.setup();
    render(<SecretlyBloom />);
    await user.click(screen.getByRole("button", { name: /Apaa emangnya\?/i }));
    const input = screen.getByPlaceholderText("Type your honest response here...");
    await user.type(input, "hmm... maybe?{Enter}");
    expect(screen.getByRole("heading", { name: /bingung ya/i })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: /Coba jawab lagi/i }));
    expect(screen.getByPlaceholderText("Type your honest response here...")).toBeTruthy();
  });

  it("shows the gentle ending for a non-horror rejection", async () => {
    const user = userEvent.setup();
    render(<SecretlyBloom />);
    await user.click(screen.getByRole("button", { name: /Yess, tell me!/i }));
    await user.type(
      screen.getByPlaceholderText("Type your honest response here..."),
      "Maaf ya, kita cuma teman{Enter}"
    );
    expect(screen.getByRole("heading", { name: /Makasih ya sudah jujur/i })).toBeTruthy();
    expect(screen.queryByAltText(/Momo/i)).toBeNull();
  });

  it("triggers the hidden Momo ending for horror keywords and can go back", async () => {
    const user = userEvent.setup();
    render(<SecretlyBloom />);
    await user.click(screen.getByRole("button", { name: /Yess, tell me!/i }));
    await user.type(
      screen.getByPlaceholderText("Type your honest response here..."),
      "EWWW!! nggak mau{Enter}"
    );
    const alert = screen.getByRole("alert");
    expect(within(alert).getByText("OH...")).toBeTruthy();
    expect(within(alert).getByText("YOU REALLY DID THAT?")).toBeTruthy();
    expect(within(alert).getByText(/Should've been nicer/i)).toBeTruthy();
    const momo = within(alert).getByAltText(/Momo/i) as HTMLImageElement;
    expect(momo.getAttribute("src")).toContain("momo.jpg");

    await user.click(within(alert).getByRole("button", { name: /Go back/i }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("heading", { name: /Ehh halloo/i })).toBeTruthy();
  });

  it("plays the jumpscare sound, allows muting, and stops on go back", async () => {
    const user = userEvent.setup();
    render(<SecretlyBloom />);
    await user.click(screen.getByRole("button", { name: /Yess, tell me!/i }));
    await user.type(
      screen.getByPlaceholderText("Type your honest response here..."),
      "najis!!{Enter}"
    );

    expect(playHorrorSound).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole("button", { name: /Mute sound/i }));
    expect(setMuted).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: /Unmute sound/i })).toBeTruthy();

    await user.click(screen.getByRole("button", { name: /Go back/i }));
    expect(stop).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("heading", { name: /Ehh halloo/i })).toBeTruthy();
  });

  it("does not trigger horror for ordinary words containing ew", async () => {
    const user = userEvent.setup();
    render(<SecretlyBloom />);
    await user.click(screen.getByRole("button", { name: /Yess, tell me!/i }));
    await user.type(
      screen.getByPlaceholderText("Type your honest response here..."),
      "a nice view of the garden{Enter}"
    );
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("heading", { name: /Makasih ya sudah jujur/i })).toBeTruthy();
  });

  it("restarts from happy ending back to intro", async () => {
    const user = userEvent.setup();
    render(<SecretlyBloom />);
    await user.click(screen.getByRole("button", { name: /Yess, tell me!/i }));
    await user.type(
      screen.getByPlaceholderText("Type your honest response here..."),
      "iya aku juga{Enter}"
    );
    await user.click(screen.getByRole("button", { name: /Baca lagi dari awal/i }));
    expect(screen.getByRole("heading", { name: /Ehh halloo/i })).toBeTruthy();
  });
});
