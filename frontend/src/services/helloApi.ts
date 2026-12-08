export async function fetchHello() {
  const response = await fetch("/api/hello");

  if (!response.ok) {
    throw new Error(`APIエラー: ${response.status}`);
  }

  const message = await response.text();

  return message;
}
