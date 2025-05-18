const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.continente.pt",
        port: "",
        pathname: "/**",
      },
    ],
  },
};
export default nextConfig;
