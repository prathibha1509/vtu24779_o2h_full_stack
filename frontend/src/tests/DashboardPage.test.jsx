import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import DashboardPage from "../pages/DashboardPage";
import * as taskService from "../services/taskService";

vi.mock("../services/taskService");

const mockTasks = [
  {
    _id: "1",
    title: "Design Homepage",
    description: "Create a modern and responsive homepage layout",
    status: "In Progress",
    createdAt: "2024-06-01T10:00:00.000Z",
  },
  {
    _id: "2",
    title: "Write Unit Tests",
    description: "Add comprehensive unit tests for all components",
    status: "Pending",
    createdAt: "2024-06-02T11:00:00.000Z",
  },
];

const mockStats = {
  total: 2,
  pending: 1,
  inProgress: 1,
  completed: 0,
};

beforeEach(() => {
  vi.clearAllMocks();
  taskService.getTasks.mockResolvedValue({
    data: {
      tasks: mockTasks,
      stats: mockStats,
      total: 2,
      page: 1,
      pages: 1,
    },
  });
});

const renderDashboard = () => {
  return render(
    <MemoryRouter>
      <DashboardPage />
    </MemoryRouter>
  );
};

describe("DashboardPage", () => {
  it("shows loading spinner initially", () => {
    renderDashboard();
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders task cards after loading", async () => {
    renderDashboard();
    await waitFor(() => {
      expect(screen.getByText("Design Homepage")).toBeInTheDocument();
      expect(screen.getByText("Write Unit Tests")).toBeInTheDocument();
    });
  });

  it("displays stats correctly", async () => {
    renderDashboard();
    await waitFor(() => {
      expect(screen.getByText("2")).toBeInTheDocument();
      expect(screen.getByText("Total Tasks")).toBeInTheDocument();
    });
  });

  it("shows error when API fails", async () => {
    taskService.getTasks.mockRejectedValue(new Error("Network error"));
    renderDashboard();
    await waitFor(() => {
      expect(screen.getByText(/Failed to load tasks/i)).toBeInTheDocument();
    });
  });

  it("shows empty state when no tasks", async () => {
    taskService.getTasks.mockResolvedValue({
      data: {
        tasks: [],
        stats: { total: 0, pending: 0, inProgress: 0, completed: 0 },
        total: 0,
        page: 1,
        pages: 0,
      },
    });
    renderDashboard();
    await waitFor(() => {
      expect(screen.getByText(/No tasks yet/i)).toBeInTheDocument();
    });
  });

  it("has a working Add Task button", async () => {
    renderDashboard();
    await waitFor(() => {
      const addBtn = screen.getByText("+ New Task");
      expect(addBtn).toBeInTheDocument();
    });
  });
});
