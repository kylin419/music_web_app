const BASE_URL = process.env.NEXT_PUBLIC_API_URL + "/concert";

export async function getTracks(keyword = "") {
  const url = keyword ? `${BASE_URL}?keyword=${encodeURIComponent(keyword)}` : BASE_URL;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch data');
  return response.json();
}

export async function getTrack(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) throw new Error('Failed to fetch details');
  return response.json();
}