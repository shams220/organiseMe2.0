import Input from "../Input/Input";
import Select from "../Select/Select";
import "./Filter.css";

const Filter = ({ filters, onChange }) => {
  const handleChange = (event) => {
    onChange({ ...filters, [event.target.name]: event.target.value });
  };

  return (
    <div className="filter-grid">
      <Input
        label="Category"
        name="category"
        value={filters.category}
        onChange={handleChange}
        placeholder="Work, personal..."
      />
      <Select label="Status" name="status" value={filters.status} onChange={handleChange}>
        <option value="">All</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </Select>
      <Select label="Priority" name="priority" value={filters.priority} onChange={handleChange}>
        <option value="">All</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </Select>
      <Select label="Sort" name="sort" value={filters.sort} onChange={handleChange}>
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="priority">Priority</option>
        <option value="dueDate">Due Date</option>
        <option value="alphabetical">Alphabetical</option>
      </Select>
    </div>
  );
};

export default Filter;
