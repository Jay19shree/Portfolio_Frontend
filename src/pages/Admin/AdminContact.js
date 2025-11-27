import React from "react";
import { Form, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { ShowLoading, HideLoading } from "../../redux/rootSlice";
import axios from "axios";

function AdminContact() {
  const dispatch = useDispatch();
  const { portfolioData } = useSelector((state) => state.root);

  const onFinish = async (values) => {
    try {
      dispatch(ShowLoading());

      const response = await axios.post("https://portfolio-backend-4-t9wj.onrender.com/api/portfolio/update-contact", {
        ...values,
        _id: portfolioData.contact._id,
      });

      dispatch(HideLoading());

      if (response.data.success) {
        message.success(response.data.message);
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
      <h1 className="text-2xl font-bold text-primary mb-5">Contact Information</h1>

      <Form
        layout="vertical"
        onFinish={onFinish}
        initialValues={portfolioData.contact}
      >
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: "Please enter your name" }]}
        >
          <input placeholder="Name" />
        </Form.Item>

        <Form.Item
          name="gender"
          label="Gender"
          rules={[{ required: true, message: "Please enter your gender" }]}
        >
          <input placeholder="Gender" />
        </Form.Item>

        <Form.Item
          name="age"
          label="Age"
          rules={[{ required: true, message: "Please enter your age" }]}
        >
          <input placeholder="Age" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: "Please enter your email" }]}
        >
          <input placeholder="Email" />
        </Form.Item>

        <Form.Item
          name="mobile"
          label="Mobile"
          rules={[{ required: true, message: "Please enter your mobile number" }]}
        >
          <input placeholder="Mobile" />
        </Form.Item>

        <Form.Item
          name="address"
          label="Address"
          rules={[{ required: true, message: "Please enter your address" }]}
        >
          <input placeholder="Address" />
        </Form.Item>

        <div className="flex justify-end w-full">
          <button type="submit" className="px-10 py-2 bg-primary text-white">
            SAVE
          </button>
        </div>
      </Form>
    </div>
  );
}

export default AdminContact;
