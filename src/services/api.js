import { NetworkError } from "../utils/errors.js";

export const api = {
  async get(url) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch {
      throw new NetworkError("Failed to fetch data");
    }
  }
};
