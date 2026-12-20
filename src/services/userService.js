import api from "../api/axios";

export const getProfile = async () => {
    // const setUser = useUserStore((state) => state.setUser);
    try {
        const response = await api.get("/users/profile");
        console.log('response.data', response.data);
        
        // setUser(response?.data?.user);
        return response.data;

    } catch (error) {
        console.log(error.response?.data?.message);
        throw error;
    }
};