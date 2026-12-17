import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { MatchGame } from "@/games/MatchGame";

it("defers random matching order until after hydration", () => {
  const random = vi.spyOn(Math, "random");
  try {
    renderToString(<MatchGame pairs={[
      { concept: "Hub", definition: "Central governance" },
      { concept: "Pods", definition: "Teams around goals" },
    ]} onFinish={() => {}} />);
    expect(random).not.toHaveBeenCalled();
  } finally {
    random.mockRestore();
  }
});