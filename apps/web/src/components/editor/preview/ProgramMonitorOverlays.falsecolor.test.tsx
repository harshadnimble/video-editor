import { afterEach, describe, expect, it } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { ProgramMonitorOverlays } from "./ProgramMonitorOverlays";
import { useColorMonitorStore } from "../../../stores/color-monitor-store";

afterEach(() => {
  cleanup();
  useColorMonitorStore.setState({ falseColor: false });
});

describe("Program monitor false colour", () => {
  it("shows the IRE band overlay and legend only while toggled on", () => {
    render(<ProgramMonitorOverlays />);
    expect(screen.queryByTestId("false-color-overlay")).toBeNull();
    expect(screen.queryByLabelText("Toggle false colour")).toBeNull();
    // driven from the store (scopes panel, agent tools)
    act(() => useColorMonitorStore.getState().setFalseColor(true));
    expect(screen.getByTestId("false-color-overlay")).toBeTruthy();
    expect(screen.getByText("Skin")).toBeTruthy();
    expect(screen.getByText("Clipped")).toBeTruthy();
    act(() => useColorMonitorStore.getState().setFalseColor(false));
    expect(screen.queryByTestId("false-color-overlay")).toBeNull();
  });
});
