import React, { useState } from 'react';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Flex, Card, Typography, Form, Input, Button, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

const { Title, Text } = Typography;
const { TextArea } = Input;
function BlogForm() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/blog')
  }

  const [form] = Form.useForm();

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();

      formData.append('title', values.title);
      formData.append('description', values.description);

      console.log('Form submitted:', values);
      console.log('FormData:', formData);

      const response = await api.post('/blog/save', values);
      const result = response.data;

      if (result.success) {
        message.success('Form submitted successfully!');
        form.resetFields();
        navigate('/blog');
      }
    } catch (error) {
      message.error('Something went wrong!');
      console.error(error);
    }
  };

  return (
    <Flex justify='center' style={{ minHeight: "80vh", margin: '60px auto' }}>
      <Card style={{ width: '80%' }}>
        <Flex justify='space-between' align='center'>
          <div>
            <Title level={2} align='left' style={{ marginTop: 0 }}>Blog</Title>
            <Text type='secondary' align='left' style={{ marginTop: 0 }}>Add the blog</Text>
          </div>
          <div>
            <Button type="primary" onClick={handleBack} style={{ background: '#0958d9' }}> <ArrowLeftOutlined /> Back</Button>
          </div>
        </Flex>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className='custom-form'
        >

          {/* title */}
          <Form.Item
            label="Title"
            name="title"
            rules={[
              {
                required: true,
                message: 'Please enter title'
              }
            ]}
            style={{ textAlign: 'left !important' }}
          >
            <Input
              placeholder="Enter title"
              size="large"
            />
          </Form.Item>

          {/* Description */}
          <Form.Item
            label="Description"
            name="description"
            rules={[
              {
                required: true,
                message: 'Please enter description'
              }
            ]}
          >
            <TextArea
              placeholder="Enter description"
              rows={5}
            />
          </Form.Item>
          {/* Submit */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              style={{
                backgroundColor: '#0958d9',
                borderColor: '#0958d9',
                height: '42px'
              }}
            >
              Submit
            </Button>
          </Form.Item>

        </Form>
      </Card>
    </Flex>
  )
}

export default BlogForm
