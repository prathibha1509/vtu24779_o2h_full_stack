import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import TaskCard from "../components/TaskCard";

const pendingTask = {
  _id: "task123",
  title: "Build Login Page",
  description: "Create a fully responsive login page with validation",
  status: "Pending",
  createdAt: "2024-01-15T10:30:00.000Z",
};

const completedTask = {
  _id: "task456",
  title: "Setup Database",
  description: "Configure MongoDB Atlas and create schemas",
  status: "Completed",
  createdAt: "2024-01-14T08:00:00.000Z",
};

describe("TaskCard Component", () => {
  it("renders task title and description", () => {
    render(
      <TaskCard task={pendingTask} onComplete={vi.fn()} onDelete={vi.fn()} />
    );
    expect(screen.getByText("Build Login Page")).toBeInTheDocument();
    expect(
      screen.getByText("Create a fully responsive login page with validation")
    ).toBeInTheDocument();
  });

  it("shows the correct status badge for Pending tasks", () => {
    render(
      <TaskCard task={pendingTask} onComplete={vi.fn()} onDelete={vi.fn()} />
    );
    expect(screen.getByText(/Pending/i)).toBeInTheDocument();
  });

  it("shows Complete button for non-completed tasks", () => {
    render(
      <TaskCard task={pendingTask} onComplete={vi.fn()} onDelete={vi.fn()} />
    );
    expect(screen.getByRole("button", { name: /Complete/i })).toBeInTheDocument();
  });

  it("does not show Complete button for completed tasks", () => {
    render(
      <TaskCard task={completedTask} onComplete={vi.fn()} onDelete={vi.fn()} />
    );
    expect(screen.queryByRole("button", { name: /Complete/i })).not.toBeInTheDocument();
  });

  it("calls onComplete when Complete button is clicked", () => {
    const mockComplete = vi.fn();
    render(
      <TaskCard task={pendingTask} onComplete={mockComplete} onDelete={vi.fn()} />
    );
    fireEvent.click(screen.getByRole("button", { name: /Complete/i }));
    expect(mockComplete).toHaveBeenCalledWith("task123");
  });

  it("calls onDelete when Delete button is clicked", () => {
    const mockDelete = vi.fn();
    render(
      <TaskCard task={pendingTask} onComplete={vi.fn()} onDelete={mockDelete} />
    );
    fireEvent.click(screen.getByText(/Delete/i));
    expect(mockDelete).toHaveBeenCalledWith("task123");
  });

  it("renders formatted creation date", () => {
    render(
      <TaskCard task={pendingTask} onComplete={vi.fn()} onDelete={vi.fn()} />
    );
    expect(screen.getByText(/Jan 15, 2024/i)).toBeInTheDocument();
  });
});
