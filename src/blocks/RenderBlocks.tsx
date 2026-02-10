import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

// Existing blocks
import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'

// New blocks
import { HeroBlock } from '@/blocks/Hero/Component'
import { GalleryBlock } from '@/blocks/Gallery/Component'
import { TestimonialBlock } from '@/blocks/Testimonial/Component'
import { FAQBlock } from '@/blocks/FAQ/Component'
import { PricingBlock } from '@/blocks/Pricing/Component'
import { StatsBlock } from '@/blocks/Stats/Component'
import { TeamBlock } from '@/blocks/Team/Component'
import { AccordionBlock } from '@/blocks/Accordion/Component'
import { TabsBlock } from '@/blocks/Tabs/Component'
import { LogoCloudBlock } from '@/blocks/LogoCloud/Component'
import { TimelineBlock } from '@/blocks/Timeline/Component'
import { VideoBlock } from '@/blocks/Video/Component'
import { MapBlock } from '@/blocks/Map/Component'
import { DividerBlock } from '@/blocks/Divider/Component'
import { SpacerBlock } from '@/blocks/Spacer/Component'
import { EmbedBlock } from '@/blocks/Embed/Component'
import { TableBlock } from '@/blocks/Table/Component'
import { IconListBlock } from '@/blocks/IconList/Component'
import { SocialLinksBlock } from '@/blocks/SocialLinks/Component'
import { NewsletterBlock } from '@/blocks/Newsletter/Component'

// Premium blocks (Awwwards-level animations)
import { AnimatedHeroBlock } from '@/blocks/Premium/AnimatedHero/Component'
import { ParallaxSectionBlock } from '@/blocks/Premium/ParallaxSection/Component'
import { StaggeredGridBlock } from '@/blocks/Premium/StaggeredGrid/Component'
import { MarqueeBlock } from '@/blocks/Premium/Marquee/Component'
import { CounterBlock } from '@/blocks/Premium/Counter/Component'
import { ImageRevealBlock } from '@/blocks/Premium/ImageReveal/Component'
import { KineticTypographyBlock } from '@/blocks/Premium/KineticTypography/Component'
import { HorizontalScrollBlock } from '@/blocks/Premium/HorizontalScroll/Component'
import { TiltCardBlock } from '@/blocks/Premium/TiltCard/Component'
import { SplitScreenBlock } from '@/blocks/Premium/SplitScreen/Component'
import { VideoShowcaseBlock } from '@/blocks/Premium/VideoShowcase/Component'
import { BeforeAfterBlock } from '@/blocks/Premium/BeforeAfter/Component'
import { InteractiveSliderBlock } from '@/blocks/Premium/InteractiveSlider/Component'
import { MorphingSVGBlock } from '@/blocks/Premium/MorphingSVG/Component'
import { ScrollProgressBlock } from '@/blocks/Premium/ScrollProgress/Component'

// Blog blocks
import { FeaturedPostsBlock } from '@/blocks/Blog/FeaturedPosts/Component'
import { PostCarouselBlock } from '@/blocks/Blog/PostCarousel/Component'
import { AuthorBioBlock } from '@/blocks/Blog/AuthorBio/Component'
import { LatestPostsBlock } from '@/blocks/Blog/LatestPosts/Component'
import { PostGridBlock } from '@/blocks/Blog/PostGrid/Component'
import { CategoryFilterBlockComponent } from '@/blocks/Blog/CategoryFilter/Component'

// Ecommerce blocks
import { ProductGridBlock } from '@/blocks/Ecommerce/ProductGrid/Component'
import { ProductCardBlock } from '@/blocks/Ecommerce/ProductCard/Component'
import { ProductShowcaseBlock } from '@/blocks/Ecommerce/ProductShowcase/Component'
import { CartBlock } from '@/blocks/Ecommerce/CartBlock/Component'
import { FeaturedProductBlock } from '@/blocks/Ecommerce/FeaturedProduct/Component'
import { ProductCarouselBlock } from '@/blocks/Ecommerce/ProductCarousel/Component'
import { CartSummaryBlock } from '@/blocks/Ecommerce/CartSummary/Component'

const blockComponents = {
  // Existing
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  // New blocks
  hero: HeroBlock,
  gallery: GalleryBlock,
  testimonial: TestimonialBlock,
  faq: FAQBlock,
  pricing: PricingBlock,
  stats: StatsBlock,
  team: TeamBlock,
  accordion: AccordionBlock,
  tabs: TabsBlock,
  logoCloud: LogoCloudBlock,
  timeline: TimelineBlock,
  video: VideoBlock,
  map: MapBlock,
  divider: DividerBlock,
  spacer: SpacerBlock,
  embed: EmbedBlock,
  table: TableBlock,
  iconList: IconListBlock,
  socialLinks: SocialLinksBlock,
  newsletter: NewsletterBlock,
  // Premium blocks (animated)
  animatedHero: AnimatedHeroBlock,
  parallax: ParallaxSectionBlock,
  stagGrid: StaggeredGridBlock,
  marquee: MarqueeBlock,
  counter: CounterBlock,
  imgReveal: ImageRevealBlock,
  kineticTypo: KineticTypographyBlock,
  hScroll: HorizontalScrollBlock,
  tiltCard: TiltCardBlock,
  split: SplitScreenBlock,
  vidShow: VideoShowcaseBlock,
  compare: BeforeAfterBlock,
  iSlider: InteractiveSliderBlock,
  morphSVG: MorphingSVGBlock,
  scrollProg: ScrollProgressBlock,
  // Blog blocks
  featuredPosts: FeaturedPostsBlock,
  postCarousel: PostCarouselBlock,
  authorBio: AuthorBioBlock,
  latestPosts: LatestPostsBlock,
  postGrid: PostGridBlock,
  categoryFilter: CategoryFilterBlockComponent,
  // Ecommerce blocks
  productGrid: ProductGridBlock,
  productCard: ProductCardBlock,
  prodShowcase: ProductShowcaseBlock,
  cartBlock: CartBlock,
  featuredProduct: FeaturedProductBlock,
  productCarousel: ProductCarouselBlock,
  cartSummary: CartSummaryBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType as keyof typeof blockComponents]

            if (Block) {
              return (
                <div key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
