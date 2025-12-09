import { getDraftComment } from "../comments/data";

export default async function PreviewPage() {
  const draftComment = await getDraftComment();

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h3 className="text-2xl font-semibold text-orange-600 mb-3">
        [Preview] {draftComment.email}
      </h3>
      <p className="text-gray-700 text-base leading-relaxed">
        {draftComment.body}
      </p>
    </main>
  );
}
