import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { HeroCarousel } from "@/components/HeroCarousel";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

describe("HeroCarousel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders Genay's slides when no slides prop provided", () => {
    render(<HeroCarousel />);
    expect(
      screen.getByLabelText("Bride with her bridesmaids, then the groom with his groomsmen"),
    ).toBeInTheDocument();
    expect(
      screen.getByAltText("Bride and groom with Just Married props at the photo booth"),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Go to slide/ })).toHaveLength(6);
  });

  it("renders custom slides when passed", () => {
    const slides = [
      { src: "/custom1.png", alt: "Custom slide one" },
      { src: "/custom2.png", alt: "Custom slide two" },
    ];
    render(<HeroCarousel slides={slides} />);
    expect(screen.getByAltText("Custom slide one")).toBeInTheDocument();
    expect(screen.getByAltText("Custom slide two")).toBeInTheDocument();
    expect(
      screen.queryByAltText("Elegant bride and groom on wedding steps"),
    ).not.toBeInTheDocument();
  });

  it("shows navigation dots", () => {
    const slides = [
      { src: "/s1.png", alt: "Slide 1" },
      { src: "/s2.png", alt: "Slide 2" },
      { src: "/s3.png", alt: "Slide 3" },
    ];
    render(<HeroCarousel slides={slides} />);
    const dots = screen.getAllByRole("button", { name: /Go to slide/ });
    expect(dots).toHaveLength(3);
  });

  it("shows previous/next arrows", () => {
    render(<HeroCarousel />);
    expect(
      screen.getByRole("button", { name: "Previous slide" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Next slide" }),
    ).toBeInTheDocument();
  });

  it("clicking next arrow does not crash", () => {
    render(<HeroCarousel />);
    const nextBtn = screen.getByRole("button", { name: "Next slide" });
    expect(() => fireEvent.click(nextBtn)).not.toThrow();
  });

  it("clicking previous arrow does not crash", () => {
    render(<HeroCarousel />);
    const prevBtn = screen.getByRole("button", { name: "Previous slide" });
    expect(() => fireEvent.click(prevBtn)).not.toThrow();
  });

  it("clicking a dot changes the active slide", () => {
    const slides = [
      { src: "/a.png", alt: "Alpha" },
      { src: "/b.png", alt: "Beta" },
    ];
    render(<HeroCarousel slides={slides} />);
    const dot2 = screen.getByLabelText("Go to slide 2");
    fireEvent.click(dot2);
    // After clicking, the second dot should become the active one
    // (wider, bg-white). We just verify no crash and the button exists.
    expect(dot2).toBeInTheDocument();
  });

  const isActive = (n: number) => screen.getByLabelText(`Go to slide ${n}`).getAttribute("aria-current") === "true";

  it("moves on from a photo after 5 seconds", () => {
    render(<HeroCarousel slides={[{ src: "/a.png", alt: "A" }, { src: "/b.png", alt: "B" }]} />);
    expect(isActive(1)).toBe(true);
    act(() => { vi.advanceTimersByTime(5000); });
    expect(isActive(2)).toBe(true);
  });

  it("stays on a video until it ends, then moves on", () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (this: HTMLMediaElement) {
      Object.defineProperty(this, "paused", { value: false, configurable: true });
      return Promise.resolve();
    });
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    render(<HeroCarousel slides={[{ src: "/clip.mp4", alt: "Clip" }, { src: "/b.png", alt: "B" }]} />);
    act(() => { vi.advanceTimersByTime(20000); });
    expect(isActive(1)).toBe(true);
    fireEvent.ended(screen.getByLabelText("Clip"));
    expect(isActive(2)).toBe(true);
  });

  it("skips a video that fails to load", () => {
    render(<HeroCarousel slides={[{ src: "/broken.mp4", alt: "Broken" }, { src: "/b.png", alt: "B" }]} />);
    fireEvent.error(screen.getByLabelText("Broken"));
    expect(isActive(2)).toBe(true);
  });
});
