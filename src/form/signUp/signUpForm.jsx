import React, { useState ,useEffect} from 'react'
import { LockOutlined, UserOutlined, CommentOutlined } from '@ant-design/icons';
import { Button, Flex, Form, Input, Card, Typography,Divider } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import {auth} from '../../config';
import api from '../../api/axios';

const { Title,Text } = Typography;
function SignUpForm() {
    const [errorMessage, setErrormessage] = useState('');
    const navigate = useNavigate();
    
    useEffect(()=>{
      auth.onAuthStateChanged((user) => {
        if(user){
          navigate('/')
        }
      })
  }, []);

    const onFinish = async (values) => {
    setErrormessage('');
    console.log('Received values of form: ', values);

    try {
      const result = await  createUserWithEmailAndPassword(auth,values.username, values.password);
      const token = await result.user.getIdToken();

      const response = await api.post("/register",
          {
            firebaseUid:result.user.uid,
            email: result.user.email
          },
          {
              headers: {
                  Authorization: `Bearer ${token}`
              }
          }
      );
      const backendResult = response.data;

      if(backendResult.success){
        navigate('/login');
      }

  } catch (error) {
      console.log(error.response?.data?.message || error.message);
      setErrormessage( error.response?.data?.message || error.message)
  }
  };
    return (
    <>
    <Flex justify='center' align='center' style={{ height: "90vh" }}>
         <Card style={{ width: 450 }}>
        <Title level={2} align='center' style={{ marginTop: 0 }}>Sign Up</Title>
    <Form
      name="login"
      initialValues={{ remember: true }}
      style={{ maxWidth: 400 }}
      onFinish={onFinish}
    >
        <Flex justify="space-between" align="center" gap='medium'>
            <Form.Item
                name="fname" rules={[{ required: true, message: 'Please input your first name!' }]} >
                <Input style={{ marginTop: 10 }} prefix={<UserOutlined />} placeholder="First name" />
            </Form.Item>
            <Form.Item
                name="lname" rules={[{ required: false}]} >
                <Input style={{ marginTop: 10 }} prefix={<UserOutlined />} placeholder="Last name" />
            </Form.Item>
        </Flex>
      <Form.Item
        name="username"
        
        rules={[{ required: true, message: 'Please input your Username!' }]}
      >
        <Input style={{ marginTop: 10 }} prefix={<UserOutlined />} placeholder="Username" />
      </Form.Item>
      <Form.Item
        name="password"
        rules={[
            {
                required: true,
                message: 'Please enter your password'
            },
            {
                min: 8,
                message: 'Password must be at least 8 characters'
            }
        ]}
      >
        <Input prefix={<LockOutlined />} style={{ marginTop: 10 }} type="password" placeholder="Password" />
      </Form.Item>
            <Form.Item
        name="confirm_password"
        dependencies={['password']}
        rules={[
            {
                required: true,
                message: 'Please confirm your password'
            },
            ({ getFieldValue }) => ({
                validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                    }

                    return Promise.reject(
                        new Error('Passwords do not match')
                    );
                }
            })
        ]}

      >
        <Input prefix={<LockOutlined />} style={{ marginTop: 10 }} type="password" placeholder="Confirm Password" />
      </Form.Item>
      
      <Text type="secondary"><CommentOutlined /> Your email address is your username.</Text>
      <div>
      <Text type='danger'>{errorMessage}</Text>
      </div>
      <Form.Item style={{marginTop:10}}>
        <Button block type="primary" style={{background: '#0958d9'}} htmlType="submit">
          Sign Up
        </Button>
      </Form.Item>
        <Divider plain>OR</Divider>
        <Flex justify="center" align="center" gap={6}>
            <Text>Do you have an account?</Text> 
            <Text underline={true}><Link to="/login" >Click here</Link></Text>
        </Flex>
    </Form>
         </Card>
    </Flex>
    </>
  );
};
export default SignUpForm
