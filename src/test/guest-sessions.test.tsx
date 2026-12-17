import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SessionNotes } from "@/components/SessionNotes";
import { guestSessions } from "@/data/guestSessions";
import { sessions } from "@/data/sessions";
import { clockQuestions, pairs, quizzes, statements } from "@/data/games";

afterEach(cleanup);

describe("Guest session content", () => {
  it("lists dated guest sessions earliest first and retains all existing chapters", () => {
    expect(sessions.map(s => s.id)).toEqual([
      "launchlab", "yellow-pages-singapore", "linkedin", "cape-io",
      "session-1", "session-2", "session-3", "session-4",
    ]);
    expect(sessions.slice(4).map(s => s.number)).toEqual([1, 2, 3, 4]);
  });

  for (const session of guestSessions) {
    it(`renders every word of ${session.id} notes in order`, () => {
      const { container } = render(<SessionNotes session={session} />);
      const original = (session.notes ?? "").split("\n").map(l => l.replace(/^\s*- /, "")).join("");
      const rendered = container.querySelector("section > div")?.textContent ?? "";
      expect(rendered.replace(/\s/g, "")).toBe(original.replace(/\s/g, ""));
      expect(container.querySelectorAll("h3")).toHaveLength((session.notes ?? "").split("\n").filter(l => l.startsWith("PART ")).length);
    });
  }

  it("preserves nested bullets and numbered steps", () => {
    const launchlab = guestSessions.find(s => s.id === "launchlab");
    expect(launchlab).toBeDefined();
    if (!launchlab) throw new Error("Missing LaunchLab notes");
    const { container } = render(<SessionNotes session={launchlab} />);
    expect(container.querySelectorAll("li > ul")).toHaveLength(8);
    expect(container.querySelectorAll("ol")).toHaveLength(3);
  });

  it("provides valid note-based games for each added session", () => {
    for (const session of guestSessions) {
      const content = session.game === "quiz" ? quizzes[session.id]
        : session.game === "match" ? pairs[session.id]
        : session.game === "clock" ? clockQuestions[session.id] : statements[session.id];
      expect(content?.length).toBeGreaterThan(0);
    }
    for (const q of [...(quizzes["launchlab"] ?? []), ...(clockQuestions["linkedin"] ?? [])]) {
      expect(q.options[q.answer]).toBeTruthy();
    }
  });
});