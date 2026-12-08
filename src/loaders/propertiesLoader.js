import axios from "axios";
import customFetch from "../utils";

const propertiesLoader = async () => {
    const response = await customFetch.get('/properties');

    return response.data;
}

export default propertiesLoader;