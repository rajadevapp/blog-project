import axios from "axios";
import {auth} from "../config";

const api = axios.create({
    baseURL: "https://blog-project-backend-green.vercel.app/api"
});

api.interceptors.request.use(async (config) => {

    const currentUser = auth.currentUser;

    if (currentUser) {
        const token = await currentUser.getIdToken();

        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});

export default api;