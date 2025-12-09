import { getPost } from '../data';

export default async function PostContent({ id }: { id: string }) {
  // Second call – cache HIT
  const post = await getPost(id);
  return <div>{post.body}</div>;
}
