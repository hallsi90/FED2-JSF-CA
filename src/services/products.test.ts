import { afterEach, expect, test, vi } from "vitest";
import { PRODUCTS_URL } from "./api";
import { fetchProducts } from "./products";

afterEach(() => {
  vi.unstubAllGlobals();
});

test("combines products across pages until nextPage is null", async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(
      Response.json({ data: [{ id: "first" }], meta: { nextPage: 2 } }),
    )
    .mockResolvedValueOnce(
      Response.json({ data: [{ id: "second" }], meta: { nextPage: null } }),
    );
  vi.stubGlobal("fetch", fetchMock);

  await expect(fetchProducts()).resolves.toEqual([
    { id: "first" },
    { id: "second" },
  ]);
  expect(fetchMock.mock.calls).toEqual([
    [`${PRODUCTS_URL}?page=1`],
    [`${PRODUCTS_URL}?page=2`],
  ]);
});

test("stops fetching when the API links back to an already visited page", async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ data: [], meta: { nextPage: 2 } }))
    .mockResolvedValueOnce(Response.json({ data: [], meta: { nextPage: 1 } }));
  vi.stubGlobal("fetch", fetchMock);

  await expect(fetchProducts()).rejects.toThrow("repeated page number");
  expect(fetchMock).toHaveBeenCalledTimes(2);
});
