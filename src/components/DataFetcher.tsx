import { useEffect } from "react"
import { useState } from "react"
import { type PostData } from "./Post/PostProps"
import { PostList } from "./PostList/PostList"
import { Post } from "./Post/Post"
import { getPost, getPosts } from "../services/post"


export const DataFetcher = () => {

    const [post, setPost] = useState<PostData | null>(null);
    const [postId, setPostId] = useState<number | null>(null);
    const [posts, setPosts] = useState<PostData[]>([]);

    const [loadingPosts, setLoadingPosts] = useState<boolean>(true);
    const [errorPosts, setErrorPosts] = useState<string | null>(null);
    
    const [loadingPost, setLoadingPost] = useState<boolean>(true);
    const [errorPost, setErrorPost] = useState<string | null>(null);
    

    useEffect(() => {
        const fetchData = async () => {
            setLoadingPosts(true);

            try {
                setPosts(await getPosts());
            } catch {
                setErrorPosts("Помилка завантаження даних про пости");
            } finally {
                setLoadingPosts(false);
            }

        }

        fetchData();
        
    },[]);

    useEffect(() => {

        const fetchData = async () => {
            if(!postId) return;
            setLoadingPost(true);

            try {
                setPost(await getPost(postId));
            } catch {
                setErrorPost("Помилка завантаження даних про пост");
            } finally {
                setLoadingPost(false);
            }
        }

        fetchData();

    },[postId]);

    return (
        <>
            {loadingPost && <p>Завантаження даних про пост ...</p>}
            {errorPost && (errorPost)}
            {!loadingPost && !errorPost && post && (<Post post={post}/>)}

            {loadingPosts && <p>Завантаження даних ...</p>}
            {errorPosts && (errorPosts)}
            {!loadingPosts && !errorPosts && (<PostList posts={posts} setPostId={setPostId}/>)}
        </>
    )
}