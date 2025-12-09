import { getPost, getUser } from '../data';

export default async function PostMeta({ userId }: { userId: string }) {
  const user = await getUser(userId);
  return (
    <div>
      <p>By {user.name}</p>
    </div>
  );
}
