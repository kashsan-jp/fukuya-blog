import PostCard from "@/components/PostCard";
import { getCollection } from "@/lib/db";
import { ObjectId } from "mongodb";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function Show({params}) {

    const {id} = await params;

    const postsCollection = await getCollection('posts')
    const post =
        id.length === 24
        ? await postsCollection?.findOne({
        _id: ObjectId.createFromHexString(id),
         }) 
        : null;

    // console.log(id);

    return (
        <div className="container lg:w-1/2 sm: min-width:90%">
            {post 
            ? <PostCard post={post}/>
            : <p>Failed to fetch the data</p>
            }

        </div>
    )
} 