import { Flex, Layout} from 'antd';
import NavBar from './nav';
const { Footer, Content } = Layout;

const contentStyle = {
    textAlign: 'center',
    minHeight: 600,
    lineHeight: '120px',
    color: '#fff',
    backgroundColor:'#F5F5F5'
};

const footerStyle = {
    textAlign: 'center',
    color: '#000',
    backgroundColor: '#fff',
};
const layoutStyle = {
    overflow: 'hidden',
    width: '100%',
};

function AppLayout({ children }) {
    return (
        <>
            <Flex style={{ margin: 0, minHeight: '100vh' }}>
                <Layout style={layoutStyle}>
                    <NavBar />
                    <Content style={contentStyle}>
                        {children}
                    </Content>
                    <Footer style={footerStyle}>© 2026 Raja. Crafted with 💙 by Raja.</Footer>
                </Layout>
            </Flex>
        </>
    )
}

export default AppLayout
