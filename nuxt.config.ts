import { cpSync, existsSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { PORTFOLIO_PROJECT_IDS } from './app/data/projects'

const workRoutesByLocale: Record<string, (id: string) => string> = {
  en: id => `/work/${id}`,
  fr: id => `/fr/projets/${id}`,
  es: id => `/es/portafolio/${id}`
}

const prerenderWorkRoutes = Object.entries(workRoutesByLocale).flatMap(([locale, pathFn]) =>
  PORTFOLIO_PROJECT_IDS.map(id => pathFn(id))
)

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],

  future: {
    compatibilityVersion: 4
  },

  app: {
    head: {
      script: [
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=G-96DW2M52M1',
          async: true
        },
        {
          innerHTML: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-96DW2M52M1');`
        }
      ]
    }
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxt/image'
  ],

  runtimeConfig: {
    public: {
      awsRegion: 'us-east-1',
      awsIdentityPoolId: 'us-east-1:4cb32f41-9337-4954-83a1-214f3ead6d6d',
      awsSnsTopicArn: 'arn:aws:sns:us-east-1:183295419448:Topic_ContactForm_ID_es_CG_03',
      //emailjs

      emailjsServiceId: process.env.NUXT_PUBLIC_EMAILJS_SERVICE_ID || '',
      emailjsTemplateId: process.env.NUXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
      emailjsPublicKey: process.env.NUXT_PUBLIC_EMAILJS_PUBLIC_KEY || ''
    }
  },

  site: {
    url: 'https://www.ingeniumbright.com',
    name: 'Ingenium Bright',
    description: 'Digital Solutions & Technology — Technology that moves your business forward.',
    defaultLocale: 'en',
    trailingSlash: true
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Ingenium Bright',
      url: 'https://www.ingeniumbright.com',
      logo: 'https://www.ingeniumbright.com/img/Logo_V3/Logo_ID_1.png',
      description: 'Digital solutions and technology boutique — web, software, automation, data and cloud.',
      sameAs: [
        'https://www.instagram.com/ingenium_bright/',
        'https://www.linkedin.com/company/ingenium-dynamics'
      ],
      email: 'francisco.monroy@ingeniumbright.com'
    }
  },

  sitemap: {
    zeroRuntime: true
  },
  robots: {
    allow: ['/'],
    sitemap: 'https://www.ingeniumbright.com/sitemap_index.xml'
  },

  routeRules: {
    '/en': { redirect: { to: '/', statusCode: 301 } },
    '/en/**': { redirect: { to: '/**', statusCode: 301 } }
  },
  
  i18n: {
    locales: [
      { code: 'en', iso: 'en-CA', name: 'English', file: 'en.json' },
      { code: 'fr', iso: 'fr-CA', name: 'Français', file: 'fr.json' },
      { code: 'es', iso: 'es', name: 'Español', file: 'es.json' }
    ],
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    lazy: true,
    langDir: 'locales/',
    baseUrl: 'https://www.ingeniumbright.com',
    detectBrowserLanguage: false,
    customRoutes: 'config',
    pages: {
      'solutions/index': {
        en: '/solutions',
        fr: '/solutions',
        es: '/soluciones'
      },
      'solutions/web': {
        en: '/web-development',
        fr: '/developpement-web',
        es: '/desarrollo-web'
      },
      'solutions/software': {
        en: '/custom-software',
        fr: '/logiciels-sur-mesure',
        es: '/software-a-medida'
      },
      'solutions/automation': {
        en: '/automation-ai',
        fr: '/automatisation-ia',
        es: '/automatizacion-ia'
      },
      'solutions/data': {
        en: '/data-analytics',
        fr: '/donnees-analytiques',
        es: '/datos-y-analitica'
      },
      'solutions/cloud': {
        en: '/cloud-security',
        fr: '/cloud-securite',
        es: '/nube-y-seguridad'
      },
      'solutions/consulting': {
        en: '/technology-consulting',
        fr: '/conseil-technologique',
        es: '/consultoria-tecnologica'
      },
  'work/index': {
    en: '/work',
    fr: '/projets',
    es: '/portafolio'
  },

  'work/[id]': {
    en: '/work/[id]',
    fr: '/projets/[id]',
    es: '/portafolio/[id]'
  },
      about: {
        en: '/about',
        fr: '/a-propos',
        es: '/sobre-nosotros'
      },
      insights: {
        en: '/insights',
        fr: '/perspectives',
        es: '/insights'
      },
      contact: {
        en: '/contact',
        fr: '/contact',
        es: '/contacto'
      }
    }
  },

  tailwindcss: {
    exposeConfig: true,
    viewer: false
  },

  image: {
    format: ['webp', 'avif']
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', ...prerenderWorkRoutes]
    }
  },

  hooks: {
    close() {
      const pub = join(process.cwd(), '.output/public')
      const sitemapDir = join(pub, 'sitemap.xml')
      const sitemapIndex = join(pub, 'sitemap_index.xml')
      if (existsSync(sitemapDir) && existsSync(sitemapIndex)) {
        rmSync(sitemapDir, { recursive: true, force: true })
        cpSync(sitemapIndex, join(pub, 'sitemap.xml'))
      }
    }
  }
})
