async function sendHttpRequest(url, config) {
  const response = await fetch(url, config);

  const resData = await response.json();

  if (!response.ok) {
    throw new Error(
      resData.message || "Sth went wrong, failed to send request."
    );
  }

  return resData;
}

export default function useHttp(url, config) {
  async function sendRequest() {
    try {
      const resData = sendHttpRequest(url, config);
    } catch (error) {}
  }
}
