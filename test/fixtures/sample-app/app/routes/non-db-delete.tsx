// Test fixture: Non-drizzle .delete() calls (URLSearchParams, Map, Set, etc.)
// These should NOT be detected as database operations

import { useSearchParams, useLoaderData } from 'react-router';
import { db } from '~/db';
import { users } from '~/db/schema';

export async function loader() {
  const result = await db.select().from(users);
  return { users: result };
}

export default function NonDbDelete() {
  const { users } = useLoaderData<typeof loader>();
  const [_searchParams, setSearchParams] = useSearchParams();

  function updateParams(key: string, value: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value === '' || value === 'all') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
      return next;
    });
  }

  const cache = new Map<string, string>();
  cache.delete('stale-key');

  const tags = new Set<string>();
  tags.delete('old-tag');

  return (
    <div>
      <button onClick={() => updateParams('status', 'all')}>Reset</button>
      <ul>
        {users.map((u: { id: string; name: string }) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  );
}
