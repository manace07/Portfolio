const images = import.meta.glob("../assets/**/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

export const getImageUrl = (path) => images[`../assets/${path}`];
