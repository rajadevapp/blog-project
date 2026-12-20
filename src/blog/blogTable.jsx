import React, { useState, useEffect } from 'react';
import { PlusCircleOutlined } from '@ant-design/icons';
import { Flex, Space, Table, Card, Typography, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import useUserStore from '../store/userStore';

const { Column, ColumnGroup } = Table;
const { Title, Text } = Typography;

function BlogTable() {
    const [data, setData] = useState([]);

    useEffect(()=>{
        getData();
    },[]);

    const getData = async() =>{
      const response = await api.get('/blog');
      const result = response.data;
      setData(result.data);
    }
const navigate = useNavigate();
const handleAdd = ()=>{
    navigate('/blog/add')
}
    return (
        <>
            <Flex justify='center' style={{ minHeight: "80vh", marginTop: '60px' }}>
                <Card style={{ width: '80%' }}>
                    <Flex justify='space-between' align='center'>
                        <Title level={2} align='left' style={{ marginTop: 0 }}>Blog</Title>
                        <div>
                            <Button type="primary" onClick={handleAdd} style={{background: '#0958d9'}}> <PlusCircleOutlined /> Add</Button>
                        </div>
                    </Flex>
                    <Table dataSource={data} style={{ overflowX:'auto' }}>
                        <Column title="Title" dataIndex="title" key="title" />
                        <Column title="Date" dataIndex="date" key="date" />
                        <Column title="Description" dataIndex="description" key="description" />
                        <Column
                            title="Action"
                            key="action"
                            render={(_, record) => (
                                <Space size="medium">
                                    <a>Invite {record.lastName}</a>
                                    <a>Delete</a>
                                </Space>
                            )}
                        />
                    </Table>
                </Card>
            </Flex>
        </>
    )
}

export default BlogTable
