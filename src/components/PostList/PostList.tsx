import { type PostsProps } from "./PostsProps"

export const PostList = ({posts, setPostId}:PostsProps) => {

    return (
        <>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <h4>{post.title}</h4>
                        <h5>{post.body}</h5>
                        <h5>{post.userId}</h5>
                        <button onClick={() => setPostId(post.id)}>Open</button>
                    </li>
                ))}
            </ul>
        </>
    )
}