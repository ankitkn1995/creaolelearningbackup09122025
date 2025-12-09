export async function getComments() {
  // Cache the route output and revalidate every 1 hour
  const res = await fetch('https://jsonplaceholder.typicode.com/comments', {
    next: { revalidate: 3600 },
  });
  return res.json();
}
export async function getComment(id: string) {
  // Revalidate the route every 30 minutes
  const res = await fetch(`https://jsonplaceholder.typicode.com/comments/${id}`, {
    next: { revalidate: 1800 },
  });
  return res.json();
}
// Opted Out of Full Route Cache
export async function getDraftComment() {
  const res = await fetch('https://jsonplaceholder.typicode.com/comments/1', {
    // Bypasses Data Cache
    cache: 'no-store',
  });

  return res.json();
}
