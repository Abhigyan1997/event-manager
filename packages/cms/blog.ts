export const latestPostQuery = `
  {
    blog {
      posts(first: 1) {
        item {
          _slug
        }
      }
    }
  }
`;
