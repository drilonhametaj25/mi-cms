import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'

// Existing blocks
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'

// New blocks
import { Hero } from '../../blocks/Hero/config'
import { Gallery } from '../../blocks/Gallery/config'
import { Testimonial } from '../../blocks/Testimonial/config'
import { FAQ } from '../../blocks/FAQ/config'
import { Pricing } from '../../blocks/Pricing/config'
import { Stats } from '../../blocks/Stats/config'
import { Team } from '../../blocks/Team/config'
import { Accordion } from '../../blocks/Accordion/config'
import { Tabs } from '../../blocks/Tabs/config'
import { LogoCloud } from '../../blocks/LogoCloud/config'
import { Timeline } from '../../blocks/Timeline/config'
import { Video } from '../../blocks/Video/config'
import { Map } from '../../blocks/Map/config'
import { Divider } from '../../blocks/Divider/config'
import { Spacer } from '../../blocks/Spacer/config'
import { Embed } from '../../blocks/Embed/config'
import { Table } from '../../blocks/Table/config'
import { IconList } from '../../blocks/IconList/config'
import { SocialLinks } from '../../blocks/SocialLinks/config'
import { Newsletter } from '../../blocks/Newsletter/config'

// Premium blocks (animated)
import { AnimatedHero } from '../../blocks/Premium/AnimatedHero/config'
import { ParallaxSection } from '../../blocks/Premium/ParallaxSection/config'
import { StaggeredGrid } from '../../blocks/Premium/StaggeredGrid/config'
import { Marquee } from '../../blocks/Premium/Marquee/config'
import { Counter } from '../../blocks/Premium/Counter/config'
import { ImageReveal } from '../../blocks/Premium/ImageReveal/config'
import { KineticTypography } from '../../blocks/Premium/KineticTypography/config'
import { HorizontalScroll } from '../../blocks/Premium/HorizontalScroll/config'
import { TiltCard } from '../../blocks/Premium/TiltCard/config'
import { SplitScreen } from '../../blocks/Premium/SplitScreen/config'
import { VideoShowcase } from '../../blocks/Premium/VideoShowcase/config'
import { BeforeAfter } from '../../blocks/Premium/BeforeAfter/config'
import { InteractiveSlider } from '../../blocks/Premium/InteractiveSlider/config'
import { MorphingSVG } from '../../blocks/Premium/MorphingSVG/config'
import { ScrollProgress } from '../../blocks/Premium/ScrollProgress/config'

// Blog blocks
import { FeaturedPosts } from '../../blocks/Blog/FeaturedPosts/config'
import { PostCarousel } from '../../blocks/Blog/PostCarousel/config'
import { AuthorBio } from '../../blocks/Blog/AuthorBio/config'
import { LatestPosts } from '../../blocks/Blog/LatestPosts/config'
import { PostGrid } from '../../blocks/Blog/PostGrid/config'
import { CategoryFilterBlock } from '../../blocks/Blog/CategoryFilter/config'

// Ecommerce blocks
import { ProductGrid } from '../../blocks/Ecommerce/ProductGrid/config'
import { ProductCard } from '../../blocks/Ecommerce/ProductCard/config'
import { ProductShowcase } from '../../blocks/Ecommerce/ProductShowcase/config'
import { CartBlock } from '../../blocks/Ecommerce/CartBlock/config'
import { FeaturedProduct } from '../../blocks/Ecommerce/FeaturedProduct/config'
import { ProductCarousel } from '../../blocks/Ecommerce/ProductCarousel/config'
import { CartSummary } from '../../blocks/Ecommerce/CartSummary/config'

import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [
                // Existing
                CallToAction,
                Content,
                MediaBlock,
                Archive,
                FormBlock,
                // New blocks
                Hero,
                Gallery,
                Testimonial,
                FAQ,
                Pricing,
                Stats,
                Team,
                Accordion,
                Tabs,
                LogoCloud,
                Timeline,
                Video,
                Map,
                Divider,
                Spacer,
                Embed,
                Table,
                IconList,
                SocialLinks,
                Newsletter,
                // Premium blocks (animated)
                AnimatedHero,
                ParallaxSection,
                StaggeredGrid,
                Marquee,
                Counter,
                ImageReveal,
                KineticTypography,
                HorizontalScroll,
                TiltCard,
                SplitScreen,
                VideoShowcase,
                BeforeAfter,
                InteractiveSlider,
                MorphingSVG,
                ScrollProgress,
                // Blog blocks
                FeaturedPosts,
                PostCarousel,
                AuthorBio,
                LatestPosts,
                PostGrid,
                CategoryFilterBlock,
                // Ecommerce blocks
                ProductGrid,
                ProductCard,
                ProductShowcase,
                CartBlock,
                FeaturedProduct,
                ProductCarousel,
                CartSummary,
              ],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
