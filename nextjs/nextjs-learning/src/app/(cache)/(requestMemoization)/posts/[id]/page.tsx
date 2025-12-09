import { getPost } from '../data';
import PostContent from './PostContent';
import PostMeta from './PostMeta';

export default async function PostPage({ params }: { params: { id: string } }) {
  // First call – cache MISS
  const post = await getPost(params.id);
console.log(post)
  return (
    <div>
      <h3>{post.title}</h3>
      <PostContent id={params.id} />
      <PostMeta userId={post.userId} />
    </div>
  );
}
