import { afterEach, expect, mock, test } from "bun:test";
import { configureStore } from "@reduxjs/toolkit";
import { fireEvent, render, screen } from "@testing-library/react";

import { ThemeProvider } from "next-themes";
import { Provider } from "react-redux";

import { api } from "@/lib/api";
import Home from "@/pages/Home";
import users from "@/store/slices/usersSlice";

const realGet = api.get;
afterEach(() => {
  api.get = realGet;
});

const renderHome = () =>
  render(
    <Provider store={configureStore({ reducer: { users } })}>
      <ThemeProvider
        attribute="class"
        scriptProps={{ type: "application/json" }}
      >
        <Home />
      </ThemeProvider>
    </Provider>,
  );

test("loads the list and shows them", async () => {
  api.get = mock(async () => ({
    status: 200,
    data: ["Ada"],
  }));
  renderHome();

  expect(await screen.findByText("Ada")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Send a request" }));
  expect(await screen.findByText("Ada")).toBeTruthy();
  expect(api.get).toHaveBeenCalledTimes(2);
});

test("says so when the request fails", async () => {
  api.get = mock(async () => {
    throw new Error("offline");
  });
  renderHome();

  expect(await screen.findByText(/backend didn.t answer/)).toBeTruthy();
});

test("switches between light and dark", async () => {
  api.get = mock(async () => ({ status: 200, data: [] }));
  renderHome();
  await screen.findByText(/in \d+ ms/);
  const wasDark = document.documentElement.classList.contains("dark");

  fireEvent.click(screen.getByRole("button", { name: /Switch to/ }));
  expect(document.documentElement.classList.contains("dark")).toBe(!wasDark);
});
