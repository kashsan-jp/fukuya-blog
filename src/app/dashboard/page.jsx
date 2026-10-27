import { deletePost } from '@/actions/posts'
import { getCollection } from '@/lib/db'
import getAuthUser from '@/lib/getAuthUser'
import { ObjectId } from 'mongodb'
import Link from 'next/link'
import React from 'react'

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function Dashboard() {

  const user = await getAuthUser()

  const postCollection = await getCollection('posts')
  const userPosts = await postCollection
    ?.find({userId: ObjectId.createFromHexString(user.userId)})
    .sort({$natural : -1})
    .toArray();

    if(!userPosts) return <p className='text-orange-700'>サーバー接続エラー(しばらくお待ちください)</p> 

    if(userPosts.length === 0) return <p className='text-orange-700'>まだあなたの書き込みはありません</p>;

  return (
    <div>
      <h1 className='title'>Dashboard</h1>
        <table>
          <thead>
            <tr>
              <th className='w-3/6'>Title</th>
              <th className='w-1/6' sr-only="true">View</th>
              <th className='w-1/6' sr-only="true">Edit</th>
              <th className='w-1/6' sr-only="true">Delete</th>
            </tr>
          </thead>
          <tbody>
            { userPosts.map((post) => (
              <tr key={post._id.toString()}>
                <td className='w-3/6'>{post.title}</td>
                <td className='w-1/6 text-blue-500'>
                  <Link href={`/posts/show/${post._id.toString()}`}>View</Link>
                </td>
                <td className='w-1/6 text-green-500'>
                  <Link href={`/posts/edit/${post._id.toString()}`}>Edit</Link>
                </td>
                <td className='w-1/6 text-red-500'>
                  <form action={deletePost}>
                    <input 
                      type='hidden' 
                      name='postId' 
                      defaultValue={post._id.toString()}
                    />
                    <button type="submit">Delete</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
    </div>
  )
}
