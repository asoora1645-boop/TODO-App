"use client";

import { useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addTask = () => {
    if (title.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title,
      description,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setDescription("");
    setShowModal(false);
  };

  const deleteTask = (id) => {
    setTasks(
      tasks.filter((task) => task.id !== id)
    );
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          My Tasks
        </h1>

        <p className="text-gray-400">
          Manage your daily work
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">

        <div className="bg-[#B5C7EB] rounded-3xl p-4">
          <h3 className="text-sm text-black-400">
            Total
          </h3>

          <p className="text-2xl font-bold">
            {tasks.length}
          </p>
        </div>

        <div className="bg-[#9EF0FF] rounded-3xl p-4">
          <h3 className="text-sm text-black-500">
            Completed
          </h3>

          <p className="text-2xl font-bold">
            {
              tasks.filter(
                (task) => task.completed
              ).length
            }
          </p>
        </div>

        <div className="bg-[#A4A5F5] rounded-3xl p-4">
          <h3 className="text-sm text-black-500">
            Pending
          </h3>

          <p className="text-2xl font-bold">
            {
              tasks.filter(
                (task) => !task.completed
              ).length
            }
          </p>
        </div>

      </div>

      {/* Task Cards */}
      <div className="grid md:grid-cols-3 gap-5">

        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-[#50C878] p-6 rounded-3xl shadow-md"
          >
            <h2 className="text-xl font-bold">
              {task.title}
            </h2>

            <p className="text-gray-300 mt-2">
              {task.description}
            </p>

            <p className="mt-4">
              Status:
              {task.completed
                ? " ✅ Completed"
                : " ⏳ Pending"}
            </p>

            <div className="flex gap-2 mt-5">

              <button
                onClick={() =>
                  toggleComplete(task.id)
                }
                className="bg-blue-500 text-black px-4 py-2 rounded-xl"
              >
                ✓
              </button>

              <button
                onClick={() =>
                  deleteTask(task.id)
                }
                className="bg-red-500 px-4 py-2 rounded-xl"
              >
                Delete
              </button>

            </div>
          </div>
        ))}

      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setShowModal(true)}
        className="
          fixed
          bottom-8
          right-8
          w-16
          h-16
          rounded-full
          bg-lime-400 
          text-black
          text-3xl
          shadow-lg
        "
      >
        +
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center">

          <div className="bg-[#1a1a1a] p-6 rounded-3xl w-96">

            <h2 className="text-2xl font-bold mb-4">
              Add Task
            </h2>

            <input
              type="text"
              placeholder="Task Title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full p-3 rounded-xl bg-[#2a2a2a] mb-4"
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              className="w-full p-3 rounded-xl bg-[#2a2a2a] mb-4"
            />

            <div className="flex gap-3">

              <button
                onClick={addTask}
                className="bg-lime-400 text-black px-4 py-2 rounded-xl"
              >
                Save
              </button>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="bg-gray-600 px-4 py-2 rounded-xl"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}