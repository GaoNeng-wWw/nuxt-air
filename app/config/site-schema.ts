export default {
  identity: {
    type: 'Person',
    name: process.env.AUTHOR ?? 'GaoNeng-wWw',
    url: process.env.SITE,
    image: process.env.AVATAR ?? 'https://avatars.githubusercontent.com/u/31283122?v=4',
    description: process.env.description ?? 'Web developer',
    jobTitle: process.env.JOB_TITLE ?? '',
    knowsAbout: process.env.KNOWS_ABOUT,
    worksFor: {
      '@type': 'Organization',
      name: process.env.WORKS_FOR_NAME,
      url: process.env.WORKS_FOR_URL,
    }
  }
};