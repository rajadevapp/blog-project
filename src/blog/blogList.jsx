import React, {useState,useEffect} from 'react'
import { LikeOutlined, LikeFilled } from "@ant-design/icons";
import { Flex, Space, Table, Card, Typography, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import Description from '../discription';
import api from '../api/axios';

const { Column, ColumnGroup } = Table;
const { Title, Text } = Typography;
const cardStyle = {
width: 250,
margin:20
};
function BlogList() {
    const [data, setData] = useState([]);

    useEffect(()=>{
        getData();
    },[]);

    const getData = async() =>{
      const response = await api.get('/blog');
      const result = response.data;
      setData(result.data);
    }
  return (
    <>
    <Flex align='center' justify='center' warp>
    {data?.length > 0 && data?.map((item,index)=>(
        <Card key={index} hoverable style={cardStyle} styles={{ body: { padding: 0, overflow: 'hidden' } }}>
        <Flex vertical  justify="flex-start" align='flex-start' style={{ padding: 10 }} gap={10}>
          <Title level={2} align='left'>{item?.title || ''}</Title>
          {item?.date && <Text type='secondary'>{item?.date || ''}</Text>}
            <Description description={item?.description || ''} />
        </Flex>
      </Card>
      
    ))}
    </Flex>
    </>
  )
}

export default BlogList