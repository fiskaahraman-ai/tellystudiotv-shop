import NextLink from 'next/link';

// next/link without viewport prefetching: the pages are tiny, and eager prefetching competes with the hero image on slow phones.
export default function Link(props) {
  return <NextLink prefetch={false} {...props} />;
}
