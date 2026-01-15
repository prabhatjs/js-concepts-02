import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../UseContextExample/UseContextHook'; // Correctly import the context

function UseEffectHook() {
  const { userData, setUserData } = useContext(UserContext); // Access context

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);  // Empty array to only run once when component mounts

  const fetchData = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      const result = await response.json();
      setPosts(result);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div>
      <h2>User Info</h2>
      <p>Name: {userData.name}</p>
      <p>Age: {userData.age}</p>
      <p>Company: {userData.company}</p>

      <h3>Posts</h3>
      <ul>
        {posts.length ? (
          posts.map((post) => <li key={post.id}>{post.title}</li>)
        ) : (
          <li>Loading posts...</li>
        )}
      </ul>
    </div>
  );
}

export default UseEffectHook;
