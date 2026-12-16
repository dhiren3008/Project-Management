// Change to 0 before deploying to production so real users don't wait unnecessarily
export const DEMO_LOADING_DELAY_MS = 1500;

export const wait = (ms = DEMO_LOADING_DELAY_MS) => {
  if (!ms) return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, ms));
};
