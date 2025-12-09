import React from 'react';
import { Button } from '../ui/button';
import { useActionState } from 'react';

// Async action simulating form submission
async function submitContactForm(previousState: any, formData: FormData) {
  const name = formData.get('name');
  const email = formData.get('email');

  if (!name || !email) {
    return {
      ...previousState,
      type: 'error',
      message: 'Name and Email are required.',
    };
  }

  // Simulate server request
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return {
    ...previousState,
    type: 'success',
    message: `Form submitted successfully! Thank you, ${name}.  `,
  };
}

const FormSubmissionImprovement = () => {
  const [state, formAction, isPending] = useActionState(submitContactForm, {
    type: 'idle',
    message: '',
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        ⚛️ React 19: Form Submission Improvements
      </h1>
      <p className="mb-4 text-gray-700">
        React 19 introduces <b>useActionState</b>, which simplifies form
        submissions by managing loading, success, and error states
        automatically.
      </p>

      <form action={formAction} className="space-y-4">
        <input
          name="name"
          type="text"
          placeholder="Name"
          className="w-full p-2 border rounded"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded"
        />
        <Button
          type="submit"
          disabled={isPending}
          className="text-white px-4 py-2 rounded cursor-pointer"
        >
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
            Automatic state management: idle, pending, success, and error.
          </li>
          <li>
            No need for <code>useState</code> or <code>useEffect</code> for form
            state.
          </li>
          <li>
            Shows loading state automatically while async submission is pending.
          </li>
          <li>
            Improves readability and reduces boilerplate in form handling.
          </li>
          <li>
            Supports server-side actions, making it ideal for frameworks like
            Next.js App Router.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default FormSubmissionImprovement;
