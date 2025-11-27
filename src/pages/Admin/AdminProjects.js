import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Modal, Form, message } from "antd";
import { HideLoading, ReloadData, ShowLoading } from "../../redux/rootSlice";
import axios from "axios";

function AdminProjects() {
  const dispatch = useDispatch();
  const { portfolioData } = useSelector((state) => state.root);
  const { projects } = portfolioData;

  const [showAddEditModal, setShowAddEditModal] = React.useState(false);
  const [selectedItemForEdit, setSelectedItemForEdit] = React.useState(null);

  const [form] = Form.useForm();

  useEffect(() => {
    if (selectedItemForEdit) {
      form.setFieldsValue(selectedItemForEdit);
    } else {
      form.resetFields();
    }
  }, [selectedItemForEdit]);

  const onFinish = async (values) => {
    try {
    const tempTechnologies = values?.technologies?.split(" , ") || [];
    values.technologies = tempTechnologies;
      dispatch(ShowLoading());

      let response;

      if (selectedItemForEdit) {
        // UPDATE PROJECT
        response = await axios.post("https://portfolio-backend-4-t9wj.onrender.com/api/portfolio/update-project", {
          ...values,
          _id: selectedItemForEdit._id,
        });
      } else {
        // ADD PROJECT
        response = await axios.post("/api/portfolio/add-project", values);
      }

      dispatch(HideLoading());

      if (response.data.success) {
        message.success(response.data.message);
        setShowAddEditModal(false);
        setSelectedItemForEdit(null);
        dispatch(ReloadData(true));
      } else {
        message.error(response.data.message);
      }
    } catch (error) {
      dispatch(HideLoading());
      message.error(error.message);
    }
  };

  const onDelete = async (item) => {
    try {
      dispatch(ShowLoading());
      const response = await axios.post("/api/portfolio/delete-project", {
        _id: item._id,
      });
      dispatch(HideLoading());

      if (response.data.success) {
        message.success(response.data.message);
        dispatch(ReloadData(true));
      } else {
        message.error(response.data.message);
      }
    } catch (error) {
      dispatch(HideLoading());
      message.error(error.message);
    }
  };

  return (
    <div className="p-5">
      {/* ADD BUTTON */}
      <div className="flex justify-end mb-5">
        <button
          className="bg-primary px-5 py-2 text-white"
          onClick={() => {
            setSelectedItemForEdit(null);
            form.resetFields();
            setShowAddEditModal(true);
          }}
        >
          Add Project
        </button>
      </div>

      {/* PROJECT CARDS */}
      <div className="grid grid-cols-4 gap-5 mt-5 sm:grid-cols-1">
        {projects.map((project) => (
          <div
            key={project._id}
            className="shadow border p-5 border-gray-400 flex flex-col"
          >
            <h1 className="text-primary text-xl font-bold">{project.title}</h1>
            <hr className="my-2" />

            <img
              src={project.image}
              alt="project"
              className="h-60 w-full object-cover rounded"
            />

            <p className="mt-2 text-sm">{project.description}</p>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                className="text-blue-600 underline mt-1 text-sm"
                rel="noreferrer"
              >
                Visit Project
              </a>
            )}

            <div className="flex justify-end gap-5 mt-5">
              <button
                className="bg-red-500 text-white px-5 py-2"
                onClick={() => onDelete(project)}
              >
                Delete
              </button>

              <button
                className="bg-primary text-white px-5 py-2"
                onClick={() => {
                  setSelectedItemForEdit(project);
                  setShowAddEditModal(true);
                }}
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ADD / EDIT MODAL */}
      <Modal
        open={showAddEditModal}
        title={selectedItemForEdit ? "Edit Project" : "Add Project"}
        footer={null}
        onCancel={() => {
          setShowAddEditModal(false);
          setSelectedItemForEdit(null);
        }}
      >
        <Form layout="vertical" 
        form={form} 
        onFinish={onFinish}
        initialValues={{
            ...selectedItemForEdit,
            technologies: selectedItemForEdit?.technologies?.join(" , "),
        }}>
          <Form.Item
            name="title"
            label="Project Title"
            rules={[{ required: true, message: "Please enter project title" }]}
          >
            <input placeholder="Project Title" />
          </Form.Item>

          <Form.Item
            name="image"
            label="Project Image URL"
            rules={[{ required: true, message: "Please enter image URL" }]}
          >
            <input placeholder="Image URL" />
          </Form.Item>

          <Form.Item
            name="link"
            label="Project Link"
            rules={[{ required: true, message: "Please enter project link" }]}
          >
            <input placeholder="Project Link" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: "Please enter description" }]}
          >
            <textarea placeholder="Description" />
          </Form.Item>

           <Form.Item
            name="technologies"
            label="Technologies"
            rules={[{ required: true, message: "Please enter technologies" }]}
          >
            <input placeholder="Technologies" />
          </Form.Item>

          {/* ACTION BUTTONS */}
          <div className="flex justify-end gap-5 mt-3">
            <button
              type="button"
              className="border-primary text-primary px-5 py-2"
              onClick={() => {
                setShowAddEditModal(false);
                setSelectedItemForEdit(null);
              }}
            >
              Cancel
            </button>

            <button className="bg-primary text-white px-5 py-2" type="submit">
              {selectedItemForEdit ? "Update" : "Add"}
            </button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}

export default AdminProjects;
