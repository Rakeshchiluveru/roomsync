import { useState, useEffect } from "react";

function Tasks() {

  // Load Tasks

  const [tasks, setTasks] = useState(() => {

    const savedTasks =
      localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [];

  });

  // Form States

  const [taskName, setTaskName] =
    useState("");

  const [assignedTo, setAssignedTo] =
    useState("");

  // Save Tasks

  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

  // Add Task

  const addTask = () => {

    if (
      taskName === "" ||
      assignedTo === ""
    ) {

      alert("Please fill all fields");

      return;
    }

    const newTask = {

      taskName,
      assignedTo,
      completed: false

    };

    setTasks([...tasks, newTask]);

    setTaskName("");
    setAssignedTo("");
  };

  // Delete Task

  const deleteTask = (index) => {

    const updatedTasks =
      tasks.filter((task, i) =>
        i !== index
      );

    setTasks(updatedTasks);
  };

  // Toggle Complete

  const toggleTask = (index) => {

    const updatedTasks =
      [...tasks];

    updatedTasks[index].completed =
      !updatedTasks[index].completed;

    setTasks(updatedTasks);
  };

  return (

    <div className="tasks">

      <h1>Task Management</h1>

      {/* Form */}

      <div className="task-form">

        <input
          type="text"
          placeholder="Task Name"
          value={taskName}
          onChange={(e) =>
            setTaskName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Assigned To"
          value={assignedTo}
          onChange={(e) =>
            setAssignedTo(e.target.value)
          }
        />

        <button onClick={addTask}>
          Add Task
        </button>

      </div>

      {/* Task Cards */}

      <div className="task-list">

        {tasks.map((task, index) => (

          <div
            className={`task-card ${
              task.completed
                ? "completed"
                : ""
            }`}
            key={index}
          >

            <h2>{task.taskName}</h2>

            <p>
              Assigned To:
              {task.assignedTo}
            </p>

            <button
              className="complete-btn"
              onClick={() =>
                toggleTask(index)
              }
            >
              {task.completed
                ? "Completed"
                : "Mark Complete"}
            </button>

            <button
              className="delete-btn"
              onClick={() =>
                deleteTask(index)
              }
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Tasks;