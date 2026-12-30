import { useState, useEffect } from 'react';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUserId , setSelectedUserId] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      setLoading(true);
      setError(null);

      try{
        const url = selectedUserId === "all" ?  "https://jsonplaceholder.typicode.com/posts" : `https://jsonplaceholder.typicode.com/posts?userId=${selectedUserId}`;
        
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

        const data = await res.json();
        setPosts(data);
      } catch {
        if (error.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
          setLoading(false)
      }
    }

    fetchPosts();

    return () => controller.abort();

  }, [selectedUserId]);

  const filterPosts = posts.filter((post) => post.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
      <div style={{ maxWidth: 800, margin: "auto", padding: 24, fontFamily: "sans-serif" }}>
        <h1>JSONPlaceholder Post Explorer</h1>

        <div style={{ display: "flex", gap: 12, marginBottom: 20}}>
          <select value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)} style={{ padding: 8 }}>
            <option value="all">ALl Users</option>
            {[1, 2, 3, 4, 5].map((id) => (
              <option key={id} value={id}>
                  User {id}
              </option>
            ))}
          </select>

          <input 
            type="text"
            placeholder='Search post title...'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ flex: 1, padding: 8}}
          />
        </div>

        {loading && <p>Loading posts...</p>}
        {error && <p style={{ color: "red"}}>Error: {error}</p>}

        {!loading && !error && (
          <>
            <p>Showing {filterPosts.length} post(s)</p>
            <div style={{ display: "grid", gap: 12}}>
              {filterPosts.map((post) => (
                <div
                  key={post.id}
                  style={{ border: "1px solid #ddd", borderRadius: 8, padding: 16}}
                >
                  <small style={{ color: "#666"}}>
                    Post #{post.id} . User {post.userId}
                  </small>
                  <h3 style={{ margin: "6px 0"}}>{post.title}</h3>
                  <p style={{ margin: 0, color: "#333"}}>{post.body}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
  );
}