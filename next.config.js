const withMDX = require('@next/mdx')()

// Species pages merged into the article under the current scientific name
const renamedSpecies = {
    'metriaclima-lombardoi': 'maylandia-lombardoi',
    'puntius-denisonii': 'sahyadria-denisonii',
    'rasbora-brigittae': 'boraras-brigittae',
    'symphysodon-heckel': 'symphysodon-discus',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
    pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
    async redirects() {
        return [
            {
                source: '/',
                destination: '/en',
                permanent: true,
            },
            ...Object.entries(renamedSpecies).map(([from, to]) => ({
                source: `/:locale(en|ru)/${from}/:path*`,
                destination: `/:locale/${to}/:path*`,
                permanent: true,
            })),
        ]
    },
}

module.exports = withMDX(nextConfig)