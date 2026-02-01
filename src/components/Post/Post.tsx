import { type PostProps } from "./PostProps";

export const Post = ({post}: PostProps) => {
    return(
        <>
            <li key={post.id}>
                <h4>{post.title}</h4>
                <h5>{post.body}</h5>
                <h5>{post.userId}</h5>
            </li>
        </>
    )
}