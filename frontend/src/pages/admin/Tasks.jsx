import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import TaskTable from "../../components/task/TaskTable";
import { getTasks,deleteTask } from "../../api/taskApi";
import { FaPlus, FaSearch } from "react-icons/fa";
import TaskModal from "../../components/task/TaskModal";
import { toast } from "react-toastify";


function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (task) => {

    const confirmDelete = window.confirm(
      `Delete "${task.title}" ?`
    );
  
    if (!confirmDelete) return;
  
    try {
  
      await deleteTask(task._id);
  
      toast.success("Task deleted");
  
      fetchTasks();
  
    } catch (error) {
  
      toast.error(
        error.response?.data?.message ||
        "Failed to delete task"
      );
  
    }
  
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-3xl font-bold">
            Tasks
          </h1>

          <p className="text-gray-500">
            Manage all tasks
          </p>
        </div>
        <button
  onClick={() => {
    setEditingTask(null);
    setShowModal(true);
  }}
  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2"
>
          <FaPlus />
          Create Task
        </button>

      </div>

      <div className="relative mb-6">

        <FaSearch
          className="absolute left-4 top-4 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search task..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className="w-full md:w-96 border rounded-lg pl-12 pr-4 py-3"
        />

      </div>

      <TaskTable
  tasks={filteredTasks}
  onEdit={(task) => {
    setEditingTask(task);
    setShowModal(true);
  }}
  onDelete={handleDelete}
/>

{showModal && (
  <TaskModal
    task={editingTask}
    onClose={() => {
      setShowModal(false);
      setEditingTask(null);
    }}
    onTaskSaved={fetchTasks}
  />
)}

    </DashboardLayout>
  );
}

export default Tasks;