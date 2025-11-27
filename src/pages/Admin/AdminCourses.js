import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Modal, Form, message } from "antd";
import { HideLoading, ReloadData, ShowLoading } from "../../redux/rootSlice";
import axios from "axios";

function AdminCourses() {
  const dispatch = useDispatch();
  const { portfolioData } = useSelector((state) => state.root);
  const { courses } = portfolioData;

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
      dispatch(ShowLoading());

      let response;

      if (selectedItemForEdit) {
        // UPDATE COURSE
        response = await axios.post("/api/portfolio/update-course", {
          ...values,
          _id: selectedItemForEdit._id,
        });
      } else {
        // ADD COURSE
        response = await axios.post("/api/portfolio/add-course", values);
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

      const response = await axios.post("https://portfolio-backend-4-t9wj.onrender.com/api/portfolio/delete-course", {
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
          Add Course
        </button>
      </div>

      {/* COURSE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-5 sm:grid-cols-1">
        {courses.map((course) => (
          <div
            key={course._id}
            className="shadow border p-5 border-gray-400 flex flex-col"
          >
            <h1 className="text-primary text-xl font-bold">{course.title}</h1>
            <hr className="my-2" />

            <img
              src={course.image}
              alt="course"
              className="h-60 w-full object-cover rounded"
            />

            <p className="mt-2 text-sm">{course.description}</p>

            {course.link && (
              <a
                href={course.link}
                target="_blank"
                className="text-blue-600 underline mt-1 text-sm"
                rel="noreferrer"
              >
                View Course
              </a>
            )}

            <div className="flex justify-end gap-5 mt-5">
              <button
                className="bg-red-500 text-white px-5 py-2"
                onClick={() => onDelete(course)}
              >
                Delete
              </button>

              <button
                className="bg-primary text-white px-5 py-2"
                onClick={() => {
                  setSelectedItemForEdit(course);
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
        title={selectedItemForEdit ? "Edit Course" : "Add Course"}
        footer={null}
        onCancel={() => {
          setShowAddEditModal(false);
          setSelectedItemForEdit(null);
        }}
      >
        <Form 
          layout="vertical"
          form={form}
          onFinish={onFinish}
        >
          <Form.Item
            name="title"
            label="Course Title"
            rules={[{ required: true, message: "Please enter course title" }]}
          >
            <input placeholder="Course Title" />
          </Form.Item>

          <Form.Item
            name="image"
            label="Course Image URL"
            rules={[{ required: true, message: "Please enter image URL" }]}
          >
            <input placeholder="Image URL" />
          </Form.Item>

          <Form.Item
            name="link"
            label="Course Link"
            rules={[{ required: true, message: "Please enter course link" }]}
          >
            <input placeholder="Course Link" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: "Please enter description" }]}
          >
            <textarea placeholder="Description" />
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

export default AdminCourses;
