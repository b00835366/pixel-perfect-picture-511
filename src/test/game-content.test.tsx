import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ClockGame } from "@/games/ClockGame";
import { QuizGame } from "@/games/QuizGame";
import { TrueFalseGame } from "@/games/TrueFalseGame";

vi.mock("@/lib/confetti", () => ({ confetti: vi.fn() }));
vi.mock("@/components/ResultsScreen", () => ({ ResultsScreen: () => null }));

afterEach(cleanup);

describe("Missing game content", () => {
  it("does not finish or start a timer for an empty clock game", () => {
    const onFinish = vi.fn();
    render(<ClockGame questions={[]} onFinish={onFinish} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(onFinish).not.toHaveBeenCalled();
  });

  it("does not record a result for an empty quiz", () => {
    const onFinish = vi.fn();
    render(<QuizGame questions={[]} onFinish={onFinish} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(onFinish).not.toHaveBeenCalled();
  });

  it("does not record a result for empty true-or-false content", () => {
    const onFinish = vi.fn();
    render(<TrueFalseGame statements={[]} onFinish={onFinish} />);
    expect(screen.queryByRole("button")).toBeNull();
    expect(onFinish).not.toHaveBeenCalled();
  });
});

describe("Populated games", () => {
  it("records a correct quiz answer", () => {
    const onFinish = vi.fn();
    render(<QuizGame questions={[{ q: "Which number is even?", options: ["Two", "Three"], answer: 0, explanation: "Two is even." }]} onFinish={onFinish} />);
    fireEvent.click(screen.getByRole("button", { name: /Two/ }));
    fireEvent.click(screen.getByRole("button", { name: /See results/ }));
    expect(onFinish).toHaveBeenCalledWith(1, 1);
  });

  it("records a correct true-or-false answer", () => {
    const onFinish = vi.fn();
    render(<TrueFalseGame statements={[{ statement: "Two is even.", answer: true, explanation: "It is divisible by two." }]} onFinish={onFinish} />);
    fireEvent.click(screen.getByRole("button", { name: "True" }));
    fireEvent.click(screen.getByRole("button", { name: /See results/ }));
    expect(onFinish).toHaveBeenCalledWith(1, 1);
  });
});