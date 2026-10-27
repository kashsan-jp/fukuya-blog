import { createPost } from "@/actions/posts";
import BlogForm from "@/components/BlogForm";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function create() {
    return (
        <div className="container lg:w-1/2 sm: min-width: 90%">
            <h1 className="title">投稿する</h1>
            <BlogForm handler={createPost}/>
        </div>
    )
}