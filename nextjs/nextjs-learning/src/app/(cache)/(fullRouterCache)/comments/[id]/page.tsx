import { getComment } from "../data";

export default async function PostPage({ params }: { params: { id: string } }) {
  const comment = await getComment(params.id);

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        {comment.id} &mdash; {comment.name}
      </h3>
      <p className="text-gray-700 text-base leading-relaxed">{comment.body}</p>
    </main>
  );
}
