import axios from 'axios';
import { IPost } from './posts.interface';

// получение данных из внешнего ресурса
export async function getPosts(): Promise<IPost[]> {
    const response = await axios.get<IPost[]>('https://jsonplaceholder.typicode.com/posts');
    return response.data;
}