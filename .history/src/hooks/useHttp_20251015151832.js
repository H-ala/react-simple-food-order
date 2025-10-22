async function sendHttpRequest(url, config) {
  const response = await fetch(url, config);

  if (!response.ok) {
    throw new Error();
  }
}

export default function useHttp() {}
