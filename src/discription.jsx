import { Typography, Tooltip } from 'antd';

const { Text } = Typography;

export default function Description({ description }) {
    return (
        <Tooltip
            title={description}
            placement="top"
            mouseEnterDelay={0.2}
        >
            <Text
                style={{
                    maxWidth: '280px',
                    display: 'block',
                    cursor: 'pointer'
                }}
            >
                {description}
            </Text>
        </Tooltip>
    );
}