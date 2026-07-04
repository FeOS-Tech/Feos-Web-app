export const pages = {
  home: "/",
  insights: "/insights",
  services: "/services",
  industries: "/industries",
  careers: "/careers",
  aboutFeOS: "/about",
};

export const blogURL = (slug, title) => {
  const Title = title.toLowerCase().split(" ").join("-");
  // const URL = `${pages.insights}/${slug}/blog/${Title}`;
  const URL = `/blog/${Title}`;
  return URL;
};

export const insightsPages = {
  cloudComputing: "/cloudComputing",
  embeddedSystems: "/embeddedSystems",
};
