import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { createTask, updateTask } from "../../api/taskApi";
import { getEmployeeList } from "../../api/employeeApi";

function TaskModal({ task=null, onClose, onTaskSaved }) {
  const [employees,setEmployees]=useState([]);
  const [loading,setLoading]=useState(false);
  const [formData,setFormData]=useState({
    title: task?.title || "",
    description: task?.description || "",
    assignedTo: task?.assignedTo?._id || task?.assignedTo || "",
    priority: task?.priority || "Medium",
    status: task?.status || "Pending",
    dueDate: task?.dueDate ? task.dueDate.substring(0,10) : "",
  });

  useEffect(()=>{
    (async()=>{
      try{
        const data=await getEmployeeList();
        setEmployees(data.employees || data.data || data);
      }catch(e){
        toast.error("Failed to load employees");
      }
    })();
  },[]);

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value});
  };

  const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
      setLoading(true);
      if(task){
        await updateTask(task._id,formData);
        toast.success("Task updated successfully");
      }else{
        await createTask(formData);
        toast.success("Task created successfully");
      }
      onTaskSaved();
      onClose();
    }catch(err){
      toast.error(err.response?.data?.message || "Operation failed");
    }finally{
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-6">
          {task ? "Edit Task" : "Create Task"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            className="w-full border rounded-lg p-3"
            placeholder="Task Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <textarea
            className="w-full border rounded-lg p-3"
            rows="4"
            placeholder="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />

          <select
            className="w-full border rounded-lg p-3"
            name="assignedTo"
            value={formData.assignedTo}
            onChange={handleChange}
            required
          >
            <option value="">Select Employee</option>
            {employees.map(emp=>(
              <option key={emp._id} value={emp._id}>
                {emp.name} ({emp.employeeId})
              </option>
            ))}
          </select>

          <div className="grid grid-cols-3 gap-4">
            <select className="border rounded-lg p-3" name="priority" value={formData.priority} onChange={handleChange}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select className="border rounded-lg p-3" name="status" value={formData.status} onChange={handleChange}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <input
              type="date"
              className="border rounded-lg p-3"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose}
              className="px-5 py-2 rounded-lg bg-gray-300">
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white"
            >
              {loading ? (task ? "Updating..." : "Creating...") : (task ? "Update Task" : "Create Task")}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default TaskModal;