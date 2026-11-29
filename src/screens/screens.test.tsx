import { act, cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { copy, motif } from "../theme";
import { makeStore, renderApp } from "../test-utils";

afterEach(cleanup);

const type = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label, { selector: "input, textarea" }), { target: { value } });

describe("age notice", () => {
  it("shows on first launch and remembers confirmation", async () => {
    const store = await makeStore({ ageConfirmed: false });
    renderApp(store);
    expect(await screen.findByText(copy.ageTitle)).toBeTruthy();
    expect(screen.getByText(`${motif.shamrock} Pota Óir`)).toBeTruthy();
    expect(screen.getByText(/^Pota Óir keeps records/)).toBeTruthy();
    await act(async () => fireEvent.click(screen.getByRole("button", { name: copy.ageConfirm })));
    expect(await screen.findByText(new RegExp(copy.brewsTitle))).toBeTruthy();
    expect(await store.getAgeConfirmed()).toBe(true);
  });

  it("does not let an under-18 visitor in", async () => {
    renderApp(await makeStore({ ageConfirmed: false }));
    fireEvent.click(await screen.findByRole("button", { name: copy.ageDecline }));
    expect(screen.getByText(copy.ageDeclined)).toBeTruthy();
    expect(screen.queryByText(new RegExp(copy.brewsTitle))).toBeNull();
  });
});

describe("brews list screen", () => {
  it("adds and edits a brew", async () => {
    const store = await makeStore();
    renderApp(store);
    expect(await screen.findByText(copy.brewsEmpty)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "+ Log a brew" }));
    type("Name", "Bog Lantern Stout");
    type("Style", "Irish dry stout");
    type("ABV %", "4.2");
    type("Brew date", "2027-03-17");
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Save brew" })));
    expect(await screen.findByText("Bog Lantern Stout")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    type("ABV %", "5");
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Save brew" })));
    await waitFor(() => expect(screen.getByText(/5% ABV/)).toBeTruthy());
    expect((await store.listBrews())[0].abv).toBe(5);
  });

  it("rejects an invalid ABV", async () => {
    renderApp(await makeStore());
    fireEvent.click(await screen.findByRole("button", { name: "+ Log a brew" }));
    type("Name", "Cursed Cask");
    type("ABV %", "lots");
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Save brew" })));
    expect(screen.getByText(/ABV must be a number/)).toBeTruthy();
  });
});

describe("brew detail screen", () => {
  it("records a tasting from a roster member", async () => {
    const store = await makeStore();
    const brew = await store.addBrew({ name: "Gilded Red", style: "Irish red", abv: 5.1, brewDate: "2027-03-01", notes: "" });
    await store.addMember({ name: "Aoife" });
    renderApp(store);
    fireEvent.click(await screen.findByRole("button", { name: "Open Gilded Red" }));
    expect(await screen.findByText(copy.tastingsEmpty)).toBeTruthy();
    fireEvent.click(await screen.findByRole("button", { name: "Aoife" }));
    fireEvent.click(screen.getByTestId("rating-4"));
    type("Tasting notes", "Toffee and a cold draught from nowhere");
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Record tasting" })));
    expect(await screen.findByText("Toffee and a cold draught from nowhere")).toBeTruthy();
    const tastings = await store.listTastings(brew.id);
    expect(tastings).toHaveLength(1);
    expect(tastings[0].rating).toBe(4);
  });
});

describe("roster screen", () => {
  it("adds and removes a local member", async () => {
    const store = await makeStore();
    renderApp(store);
    fireEvent.click(await screen.findByRole("tab", { name: "Roster" }));
    expect(await screen.findByText(copy.rosterEmpty)).toBeTruthy();
    type("Member name", "Siobhan");
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Sign the ledger" })));
    expect(await screen.findByText(/Siobhan/)).toBeTruthy();
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Remove" })));
    await waitFor(() => expect(screen.queryByText(/Siobhan/)).toBeNull());
    expect(await store.listMembers()).toHaveLength(0);
  });
});
