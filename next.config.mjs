/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif','image/webp'] },
  outputFileTracingIncludes: {
    '/*': ['./public/downloads/*.md'],
  },
  // Keep existing bookmarks working. Only the product host serves the independent site.
  async redirects() {
    return [
      {source:'/relay-product.html', destination:'https://relay.barnx.xyz/', permanent:false},
      {source:'/relay/:rest*', destination:'https://relay.barnx.xyz/', permanent:false},
      {source:'/:rest((?!relay-kit/).+)', has:[{type:'host',value:'relay\\.barnx\\.xyz'}],
        destination:'https://relay.barnx.xyz/', permanent:false},
    ];
  },
  async rewrites() {
    return {beforeFiles:[
      {source:'/', has:[{type:'host',value:'relay\\.barnx\\.xyz'}],
       destination:'/relay-product.html'}
    ],afterFiles:[],fallback:[]};
  },
  async headers() {
    const securityHeaders = [
      { key: 'Content-Security-Policy', value: "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; upgrade-insecure-requests" },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    ];

    return [
      { source: '/(.*)', headers: securityHeaders },
      { source: '/admin/:path*', headers: [{ key: 'Cache-Control', value: 'private, no-store, max-age=0' }] },
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }] },
    ];
  },
};
export default nextConfig;
