import { useState } from "react";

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
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState("");

  async function sendRequest() {
    setIsLoading(true);
    try {
      const resData = sendHttpRequest(url, config);
      setData(data);
    } catch (error) {
      setError(error.message || "Sth went wrong!");
    }
    setIsLoading(false);
  }
}
