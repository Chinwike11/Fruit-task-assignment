
function TaskList() {
  const tasks = [
    "Read notes",
    "Practice .map()",
    "Push to GitHub",
    "Review React"
  ];

  return (
    <div>
      <h2>My Tasks</h2>
      <ol>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ol>
    </div>
  );
}

export default TaskList;
