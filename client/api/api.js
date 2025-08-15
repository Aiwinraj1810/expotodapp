export async function getTodos() {
  console.log('Fetching todos...');
  const response = await fetch('http://192.168.0.106:4000/todos');
  console.log('Response status:', response.status);
  const json = await response.json();
  console.log('Received data:', json);
  return json;
}


export const toggleTodo = async (id) => {
  const response = await fetch(`http://192.168.0.106:4000/todos/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ toggle: true }), // or send the new status if needed
  });

  if (!response.ok) {
    throw new Error('Failed to toggle todo');
  }

  return response.json();
};
