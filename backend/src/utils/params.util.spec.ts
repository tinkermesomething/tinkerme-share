import { getParam, getShareId } from "./params.util";

const req = (params: Record<string, string | string[]>) => ({ params }) as any;

describe("params util", () => {
  it("getParam returns a string param", () => {
    expect(getParam(req({ a: "x" }), "a")).toBe("x");
  });

  it("getParam takes the first value of an array param", () => {
    expect(getParam(req({ a: ["x", "y"] }), "a")).toBe("x");
  });

  it("getShareId prefers :shareId and falls back to :id", () => {
    expect(getShareId(req({ shareId: "s", id: "i" }))).toBe("s");
    expect(getShareId(req({ id: "i" }))).toBe("i");
  });
});
