import { Helmet } from 'react-helmet-async'

interface SEOHeadProps {
  title?: string
  description?: string
  image?: string
  url?: string
}

export function SEOHead({
  title = 'Vitor Baccin | Desenvolvedor .NET Sênior e Full Stack',
  description = 'Portfólio de Vitor Baccin, desenvolvedor com 20 anos de experiência em C#, .NET, ASP.NET Core, React, TypeScript, SaaS e integrações.',
  image = 'https://the-vitor.is-a.dev/og-image.png',
  url = 'https://the-vitor.is-a.dev',
}: SEOHeadProps) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      <meta name="author" content="Vitor Baccin" />
      <meta
        name="keywords"
        content="desenvolvedor .NET, C#, ASP.NET Core, React, TypeScript, EF Core, SaaS, integrações, n8n"
      />
      <link rel="canonical" href={url} />
    </Helmet>
  )
}
