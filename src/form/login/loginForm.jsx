import React, { useEffect, useState } from 'react'
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Checkbox, Flex, Form, Input, Card, Typography,Divider } from 'antd';
import { Link,useNavigate } from 'react-router-dom';
import {auth} from '../../config';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { getProfile } from '../../services/userService';
import api from '../../api/axios';
import useUserStore from '../../store/userStore';

const { Title,Text } = Typography;
function LoginForm() {
    const navigate = useNavigate();
    const [errorMessage, setErrormessage] = useState('');
    const setUser = useUserStore((state) => state.setUser);
    const onFinish = (values) => {
      setErrormessage('');
    signInWithEmailAndPassword(auth, values.username, values.password).then( async ()=>{
      const response = await getProfile();
     
      try{
        setUser(response.user);
        navigate('/');
      }catch(e){
        console.log('user auth error: ', e.message);
      }

    }).catch((e)=>{
      setErrormessage('Invalid username and password');
    })
  };

  useEffect(()=>{
      auth.onAuthStateChanged((user) => {
        if(user){
          navigate('/')
        }
      })
  }, []);
    return (
    <>
    <Flex justify='center' align='center' style={{ height: "90vh" }}>
         <Card style={{ width: 400 }}>
        <Title level={2} align='center' style={{ marginTop: 0 }}>Login</Title>
    <Form
      name="login"
      initialValues={{ remember: true }}
      style={{ maxWidth: 360 }}
      onFinish={onFinish}
    >
      <Form.Item
        name="username"
        
        rules={[{ required: true, message: 'Please enter your Username!' }]}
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
      <Text type='danger'>{errorMessage}</Text>

      <Form.Item>
        <Button block type="primary" style={{background: '#0958d9'}} htmlType="submit">
          Log in
        </Button>
      </Form.Item>
      <Divider plain>OR</Divider>
      <Flex justify="center" align="center" gap={6}>
          <Text>Create a new account?</Text> 
          <Text underline={true}><Link to="/signUp" >Click here</Link></Text>
      </Flex>
    </Form>
         </Card>
    </Flex>
    </>
  );
};
export default LoginForm
