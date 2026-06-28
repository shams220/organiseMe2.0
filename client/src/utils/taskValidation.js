import * as Yup from "yup";

export const taskSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  priority: Yup.string()
    .oneOf(["Low", "Medium", "High"], "Select valid priority")
    .required("Priority is required"),
  status: Yup.string()
    .oneOf(["Pending", "In Progress", "Completed"], "Select valid status")
    .required("Status is required"),
  category: Yup.string().required("Category is required"),
  dueDate: Yup.string().required("Due date is required"),
});
