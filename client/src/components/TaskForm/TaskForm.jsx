import { useState } from "react";
import Button from "../Button/Button";
import Input from "../Input/Input";
import Select from "../Select/Select";
import Textarea from "../Textarea/Textarea";
import { taskSchema } from "../../utils/taskValidation";
import "./TaskForm.css";

const initialTask = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  category: "",
  dueDate: "",
};

const TaskForm = ({ task, onSubmit, loading }) => {
  const [formData, setFormData] = useState(task || initialTask);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await taskSchema.validate(formData, { abortEarly: false });
      await onSubmit({
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        status: formData.status,
        category: formData.category,
        dueDate: formData.dueDate,
      });
    } catch (error) {
      const validationErrors = {};
      error.inner?.forEach((item) => {
        validationErrors[item.path] = item.message;
      });
      setErrors(validationErrors);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <Input label="Title" name="title" value={formData.title} onChange={handleChange} error={errors.title} />
      <Textarea
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        error={errors.description}
      />
      <div className="task-form-grid">
        <Select label="Priority" name="priority" value={formData.priority} onChange={handleChange} error={errors.priority}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </Select>
        <Select label="Status" name="status" value={formData.status} onChange={handleChange} error={errors.status}>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </Select>
      </div>
      <div className="task-form-grid">
        <Input label="Category" name="category" value={formData.category} onChange={handleChange} error={errors.category} />
        <Input
          label="Due Date"
          name="dueDate"
          type="date"
          value={formData.dueDate?.slice(0, 10)}
          onChange={handleChange}
          error={errors.dueDate}
        />
      </div>
      <Button type="submit" loading={loading}>
        Save Task
      </Button>
    </form>
  );
};

export default TaskForm;
