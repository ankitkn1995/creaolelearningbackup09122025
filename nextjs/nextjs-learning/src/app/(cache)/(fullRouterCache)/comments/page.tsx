import { getComments } from './data';
import Link from 'next/link';

export default async function CommentListPage() {
  const comments = await getComments();

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h3 className="text-2xl font-semibold mb-4">Comments</h3>
      <ul className="space-y-4">
        {comments.slice(0, 10).map((comment: any) => (
          <li key={comment.id} className="p-4 border rounded-lg shadow-sm hover:shadow-md transition">
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-medium">ID:</span> {comment.id} &mdash; <span className="font-medium">Email:</span> {comment.email}
            </p>
            <Link href={`/comments/${comment.id}`} className="text-blue-600 hover:underline">
          {comment.body}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
