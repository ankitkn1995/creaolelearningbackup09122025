import { getPosts } from './data'
import Link from 'next/link'

export default async function PostsListPage() {
  const posts = await getPosts()

  return (
    <div>
      <h3>Post List</h3>
      <ul>
        {posts.map((post: { id: string; title: string }) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
