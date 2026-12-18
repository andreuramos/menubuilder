import {afterEach, vi} from "vitest";
import {ApiError, createDish, getMenu} from "./client";

function mockFetch(status: number, body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), {status}));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("api client", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sends json bodies to the /api prefix", async () => {
    const fetchMock = mockFetch(201, {id: 1});
    const dish = {name: "Pisto", category: "verdura", ingredients: [], recipe: ""};

    await createDish(dish);

    expect(fetchMock).toHaveBeenCalledWith("/api/dish", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(dish),
    });
  });

  it("raises the server error message", async () => {
    mockFetch(400, {error: "sushi is not a valid category"});

    await expect(createDish({name: "x", category: "sushi", ingredients: [], recipe: ""}))
      .rejects.toEqual(new ApiError(400, "sushi is not a valid category"));
  });

  it("returns null when there is no menu yet", async () => {
    mockFetch(404, {error: "there is no menu for the current week"});

    expect(await getMenu()).toBeNull();
  });
});
