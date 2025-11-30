/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  serverExternalPackages: ['@grpc/grpc-js', '@grpc/proto-loader'],
}

module.exports = nextConfig
