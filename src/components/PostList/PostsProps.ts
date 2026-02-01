import { type PostData } from "../Post/PostProps"

export type PostsProps = {
    posts: PostData[],
    setPostId: (postId: number) => void
}