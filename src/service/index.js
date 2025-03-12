import axios from "axios";


const URL_BASE = `${process.env.REACT_APP_BACK_URL}/`
const api = axios.create({
    baseURL: URL_BASE,
    headers: {
        'Content-Type': 'application/json'
    },
    withCredentials: true
})

const fetchApi = async (data, path, method='GET', params={}) => {
    let headers = {
        'Content-Type': 'application/json'
    }

    let response;
    try {
        response = await api({
            url: `${URL_BASE + path}`,
            method,
            data,
            headers,
        });
        return response;

    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.log('handleAxiosError', error.response)
            return error.response
        } else {
            console.log('handleUnexpectedError', error)
        }
    }
}

const ApiService = {
    get: (path, params={}) => fetchApi({}, path, 'GET', params),
    post: (data, path) => fetchApi(data, path, 'POST'),
    patch: (data, path) => fetchApi(data, path, 'PATCH'),
    delete: (id, path) => fetchApi({}, `${path}/${id}`, 'DELETE'),
}

export default ApiService;
