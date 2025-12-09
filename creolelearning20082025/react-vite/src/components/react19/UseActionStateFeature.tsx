import React, { useActionState } from 'react';
import { Button } from '../ui/button';

const UseActionStateFeature = () => {
  const [state, formAction, isPending] = useActionState(submitComment, {
    type: 'idle',
    message: '',
    data: null,
  });
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">⚛️ React 19: useActionState</h1>
      <p className="mb-4 text-gray-700">
        The <b>useActionState</b> hook simplifies async actions like form
        submissions, handling loading, success, and error states automatically.
      </p>
      <form action={formAction} className="space-y-2">
        <textarea
          name="comment"
          placeholder="Write your comment..."
          className="w-full p-2 border rounded"
        />
        <Button
          type="submit"
          disabled={isPending}
          className="cursor-pointer text-white px-4 py-2 rounded"
        >
          {' '}
          {isPending ? 'Submitting...' : 'Submit'}
        </Button>
      </form>
      {state.type === 'error' && (
        <p className="text-red-600 mt-2">{state.message}</p>
      )}
      {state.type === 'success' && (
        <p className="text-green-600 mt-2">{state.message}</p>
      )}
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h2 className="font-semibold mb-2">📖 Key Features:</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700">
          <li>
            Tracks <b>idle, pending, success, error</b> states automatically.
          </li>
          <li>
            Simplifies async form submissions without <code>useState</code> or{' '}
            <code>useEffect</code>.
          </li>
          <li>
            Provides <b>isPending</b> for showing loading indicators.
          </li>
          <li>
            Supports server-side actions in frameworks like Next.js App Router.
          </li>
          <li>Can manage optimistic updates before async actions complete.</li>
        </ul>
      </div>
    </div>
  );
};

async function submitComment(previousState: any, formData: FormData) {
  console.log(previousState, formData);
  const comment = formData.get('comment');
  console.log('Submitting comment:', comment);
  if (!comment) {
    return {
      ...previousState,
      type: 'error',
      message: 'Comment cannot be empty.',
    };
  }
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return {
    ...previousState,
    type: 'success',
    message: 'Comment submitted successfully!',
    data: { text: comment },
  };
}
export default UseActionStateFeature;
