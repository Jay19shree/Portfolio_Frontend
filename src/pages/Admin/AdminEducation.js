import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Modal, Form, message } from "antd";
import { HideLoading, ReloadData, ShowLoading } from "../../redux/rootSlice";
import axios from "axios";

function AdminEducation() {
  const dispatch = useDispatch();
  const { portfolioData } = useSelector((state) => state.root);
  const { educations } = portfolioData;

  const [showAddEditModal, setShowAddEditModal] = React.useState(false);
  const [selectedItemForEdit, setSelectedItemForEdit] = React.useState(null);

  const [form] = Form.useForm();

  // Load form values when editing
  useEffect(() => {
    if (selectedItemForEdit) {
      form.setFieldsValue(selectedItemForEdit);
    } else {
      form.resetFields();
    }
  }, [selectedItemForEdit]);

  // Submit form
  const onFinish = async (values) => {
    try {
      dispatch(ShowLoading());
      let response;

      if (selectedItemForEdit) {
        response = await axios.post("/api/portfolio/update-education", {
          ...values,
          _id: selectedItemForEdit._id,
        });
      } else {
        response = await axios.post("https://portfolio-backend-4-t9wj.onrender.com/api/portfolio/add-education", values);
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

  // Delete education item
  const onDelete = async (item) => {
    try {
      dispatch(ShowLoading());
      const response = await axios.post("/api/portfolio/delete-education", {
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
          Add Education
        </button>
      </div>

      {/* EDUCATION CARDS */}
      <div className="grid grid-cols-4 gap-5 mt-5 sm:grid-cols-1">
        {educations.map((education) => (
          <div
            key={education._id}
            className="shadow border p-5 border-gray-400 flex flex-col"
          >
            <h1 className="text-primary text-xl font-bold">
              {education.period}
            </h1>

            <hr className="my-2" />

            <h1>Institute: {education.institution}</h1>
            <h1>Degree: {education.degree}</h1>
            <p className="mt-2 text-sm">{education.description}</p>

            <div className="flex justify-end gap-5 mt-5">
              <button
                className="bg-red-500 text-white px-5 py-2"
                onClick={() => onDelete(education)}
              >
                Delete
              </button>

              <button
                className="bg-primary text-white px-5 py-2"
                onClick={() => {
                  setSelectedItemForEdit(education);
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
        title={selectedItemForEdit ? "Edit Education" : "Add Education"}
        footer={null}
        onCancel={() => {
          setShowAddEditModal(false);
          setSelectedItemForEdit(null);
        }}
      >
        <Form layout="vertical" form={form} onFinish={onFinish}>

          <Form.Item
            name="period"
            label="Period"
            rules={[{ required: true, message: "Please enter period" }]}
          >
            <input placeholder="e.g. 2022 - 2024" />
          </Form.Item>

          <Form.Item
            name="institution"
            label="Institution"
            rules={[{ required: true, message: "Please enter institution" }]}
          >
            <input placeholder="Institute / College Name" />
          </Form.Item>

          <Form.Item
            name="degree"
            label="Degree"
            rules={[{ required: true, message: "Please enter degree" }]}
          >
            <input placeholder="e.g. MCA, BCA, HSSC" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: "Please enter description" }]}
          >
            <textarea placeholder="Describe your education" />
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

export default AdminEducation;
