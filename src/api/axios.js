import axios from "axios";
import {auth} from "../config";

const api = axios.create({
    baseURL: "http://localhost:3000/api"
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