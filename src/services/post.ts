import { type PostData } from "../components/Post/PostProps";
import axios from "axios";

const API_URL = 'https://jsonplaceholder.typicode.com';

export const getPosts = async():Promise<PostData[]> => {
    const response = await axios.get<PostData[]>(`${API_URL}/posts`);
    return  response.data;
}

export const getPost = async(postId: number):Promise<PostData> => {
    const response = await axios.get<PostData>(`${API_URL}/posts/${postId}`);
    return  response.data;
}