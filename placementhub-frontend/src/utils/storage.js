export const storage = {
  get: (key) => {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : null;
    } catch {
      return null;
    }
  },
  set: (key, val) => {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (err) {
      console.error(err);
    }
  },
  remove: (key) => {
    localStorage.removeItem(key);
  }
};
export default storage;
