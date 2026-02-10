import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_hero_buttons_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_hero_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_hero_height" AS ENUM('auto', 'screen', 'half', 'threequarters');
  CREATE TYPE "public"."enum_pages_blocks_hero_background_type" AS ENUM('color', 'image', 'video');
  CREATE TYPE "public"."enum_pages_blocks_hero_text_color" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_hero_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_hero_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_hero_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_gallery_layout" AS ENUM('grid', 'masonry', 'slider');
  CREATE TYPE "public"."enum_pages_blocks_gallery_columns" AS ENUM('2', '3', '4', '5', '6');
  CREATE TYPE "public"."enum_pages_blocks_gallery_gap" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_pages_blocks_gallery_aspect_ratio" AS ENUM('auto', 'square', 'landscape', 'portrait');
  CREATE TYPE "public"."enum_pages_blocks_gallery_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_gallery_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_gallery_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_testimonial_layout" AS ENUM('grid', 'carousel', 'single');
  CREATE TYPE "public"."enum_pages_blocks_testimonial_columns" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum_pages_blocks_testimonial_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_testimonial_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_testimonial_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_faq_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_faq_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_faq_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_pricing_plans_period" AS ENUM('month', 'year', 'once', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_pricing_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_pricing_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_pricing_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_stats_layout" AS ENUM('row', 'grid');
  CREATE TYPE "public"."enum_pages_blocks_stats_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_stats_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_stats_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_team_members_social_platform" AS ENUM('linkedin', 'twitter', 'github', 'instagram', 'facebook', 'website', 'email');
  CREATE TYPE "public"."enum_pages_blocks_team_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_team_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_team_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_team_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_accordion_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_accordion_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_accordion_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_tabs_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_tabs_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_tabs_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_logo_cloud_style" AS ENUM('grid', 'inline', 'marquee');
  CREATE TYPE "public"."enum_pages_blocks_logo_cloud_columns" AS ENUM('3', '4', '5', '6');
  CREATE TYPE "public"."enum_pages_blocks_logo_cloud_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_logo_cloud_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_logo_cloud_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_timeline_orientation" AS ENUM('vertical', 'horizontal');
  CREATE TYPE "public"."enum_pages_blocks_timeline_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_timeline_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_timeline_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_video_source" AS ENUM('youtube', 'vimeo', 'file');
  CREATE TYPE "public"."enum_pages_blocks_video_aspect_ratio" AS ENUM('16:9', '4:3', '1:1', '9:16');
  CREATE TYPE "public"."enum_pages_blocks_video_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_video_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_video_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_map_height" AS ENUM('small', 'medium', 'large', 'full');
  CREATE TYPE "public"."enum_pages_blocks_map_style" AS ENUM('roadmap', 'satellite', 'hybrid', 'terrain');
  CREATE TYPE "public"."enum_pages_blocks_map_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_map_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_divider_style" AS ENUM('line', 'dashed', 'dotted', 'double');
  CREATE TYPE "public"."enum_pages_blocks_divider_width" AS ENUM('full', 'threequarters', 'half', 'quarter');
  CREATE TYPE "public"."enum_pages_blocks_divider_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_divider_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_spacer_height_desktop" AS ENUM('xs', 'small', 'medium', 'large', 'xlarge', 'xxlarge');
  CREATE TYPE "public"."enum_pages_blocks_spacer_height_tablet" AS ENUM('', 'xs', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_spacer_height_mobile" AS ENUM('', 'xs', 'small', 'medium', 'large');
  CREATE TYPE "public"."enum_pages_blocks_embed_aspect_ratio" AS ENUM('16:9', '4:3', '1:1', '21:9');
  CREATE TYPE "public"."enum_pages_blocks_embed_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_embed_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_table_headers_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_table_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_table_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_table_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_icon_list_layout" AS ENUM('list', 'grid-2', 'grid-3', 'grid-4');
  CREATE TYPE "public"."enum_pages_blocks_icon_list_icon_style" AS ENUM('circle', 'square', 'none');
  CREATE TYPE "public"."enum_pages_blocks_icon_list_icon_color" AS ENUM('primary', 'success', 'warning', 'error', 'gray');
  CREATE TYPE "public"."enum_pages_blocks_icon_list_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_icon_list_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_icon_list_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_social_links_links_platform" AS ENUM('facebook', 'twitter', 'instagram', 'linkedin', 'youtube', 'tiktok', 'github', 'discord', 'telegram', 'whatsapp', 'email', 'website');
  CREATE TYPE "public"."enum_pages_blocks_social_links_style" AS ENUM('icons', 'icons-labels', 'buttons');
  CREATE TYPE "public"."enum_pages_blocks_social_links_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_pages_blocks_social_links_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_social_links_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_social_links_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_social_links_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum_pages_blocks_newsletter_style" AS ENUM('inline', 'stacked', 'card');
  CREATE TYPE "public"."enum_pages_blocks_newsletter_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_newsletter_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_newsletter_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_buttons_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_height" AS ENUM('auto', 'screen', 'half', 'threequarters');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_background_type" AS ENUM('color', 'image', 'video');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_text_color" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_layout" AS ENUM('grid', 'masonry', 'slider');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_columns" AS ENUM('2', '3', '4', '5', '6');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_gap" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_aspect_ratio" AS ENUM('auto', 'square', 'landscape', 'portrait');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_gallery_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonial_layout" AS ENUM('grid', 'carousel', 'single');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonial_columns" AS ENUM('1', '2', '3');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonial_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonial_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_testimonial_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_plans_period" AS ENUM('month', 'year', 'once', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_layout" AS ENUM('row', 'grid');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_team_members_social_platform" AS ENUM('linkedin', 'twitter', 'github', 'instagram', 'facebook', 'website', 'email');
  CREATE TYPE "public"."enum__pages_v_blocks_team_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_team_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_team_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_team_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_accordion_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_accordion_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_accordion_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_tabs_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_tabs_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_tabs_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_cloud_style" AS ENUM('grid', 'inline', 'marquee');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_cloud_columns" AS ENUM('3', '4', '5', '6');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_cloud_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_cloud_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_logo_cloud_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_orientation" AS ENUM('vertical', 'horizontal');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_video_source" AS ENUM('youtube', 'vimeo', 'file');
  CREATE TYPE "public"."enum__pages_v_blocks_video_aspect_ratio" AS ENUM('16:9', '4:3', '1:1', '9:16');
  CREATE TYPE "public"."enum__pages_v_blocks_video_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_video_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_video_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_map_height" AS ENUM('small', 'medium', 'large', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_map_style" AS ENUM('roadmap', 'satellite', 'hybrid', 'terrain');
  CREATE TYPE "public"."enum__pages_v_blocks_map_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_map_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_style" AS ENUM('line', 'dashed', 'dotted', 'double');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_width" AS ENUM('full', 'threequarters', 'half', 'quarter');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_divider_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_spacer_height_desktop" AS ENUM('xs', 'small', 'medium', 'large', 'xlarge', 'xxlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_spacer_height_tablet" AS ENUM('', 'xs', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_spacer_height_mobile" AS ENUM('', 'xs', 'small', 'medium', 'large');
  CREATE TYPE "public"."enum__pages_v_blocks_embed_aspect_ratio" AS ENUM('16:9', '4:3', '1:1', '21:9');
  CREATE TYPE "public"."enum__pages_v_blocks_embed_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_embed_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_table_headers_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_table_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_table_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_table_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_list_layout" AS ENUM('list', 'grid-2', 'grid-3', 'grid-4');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_list_icon_style" AS ENUM('circle', 'square', 'none');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_list_icon_color" AS ENUM('primary', 'success', 'warning', 'error', 'gray');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_list_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_list_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_list_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_social_links_links_platform" AS ENUM('facebook', 'twitter', 'instagram', 'linkedin', 'youtube', 'tiktok', 'github', 'discord', 'telegram', 'whatsapp', 'email', 'website');
  CREATE TYPE "public"."enum__pages_v_blocks_social_links_style" AS ENUM('icons', 'icons-labels', 'buttons');
  CREATE TYPE "public"."enum__pages_v_blocks_social_links_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum__pages_v_blocks_social_links_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_social_links_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_social_links_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_social_links_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_style" AS ENUM('inline', 'stacked', 'card');
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_newsletter_animation_config_preset" AS ENUM('fadeIn', 'fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'scaleIn', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'stagger');
  CREATE TABLE "pages_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_hero_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_hero_buttons_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "pages_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"alignment" "enum_pages_blocks_hero_alignment" DEFAULT 'center',
  	"height" "enum_pages_blocks_hero_height" DEFAULT 'auto',
  	"background_type" "enum_pages_blocks_hero_background_type" DEFAULT 'color',
  	"background_color" varchar,
  	"background_image_id" integer,
  	"background_video" varchar,
  	"overlay" boolean DEFAULT true,
  	"overlay_opacity" numeric DEFAULT 50,
  	"text_color" "enum_pages_blocks_hero_text_color" DEFAULT 'light',
  	"spacing_padding_top" "enum_pages_blocks_hero_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_hero_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_hero_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum_pages_blocks_gallery_layout" DEFAULT 'grid',
  	"columns" "enum_pages_blocks_gallery_columns" DEFAULT '3',
  	"gap" "enum_pages_blocks_gallery_gap" DEFAULT 'medium',
  	"lightbox" boolean DEFAULT true,
  	"aspect_ratio" "enum_pages_blocks_gallery_aspect_ratio" DEFAULT 'auto',
  	"spacing_padding_top" "enum_pages_blocks_gallery_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_gallery_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_gallery_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_testimonial_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"author" varchar,
  	"role" varchar,
  	"avatar_id" integer,
  	"rating" numeric DEFAULT 5
  );
  
  CREATE TABLE "pages_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"layout" "enum_pages_blocks_testimonial_layout" DEFAULT 'grid',
  	"columns" "enum_pages_blocks_testimonial_columns" DEFAULT '3',
  	"show_rating" boolean DEFAULT true,
  	"spacing_padding_top" "enum_pages_blocks_testimonial_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_testimonial_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_testimonial_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"allow_multiple" boolean DEFAULT false,
  	"generate_schema" boolean DEFAULT true,
  	"spacing_padding_top" "enum_pages_blocks_faq_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_faq_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_faq_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"feature" varchar,
  	"included" boolean DEFAULT true
  );
  
  CREATE TABLE "pages_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"highlighted" boolean DEFAULT false,
  	"description" varchar,
  	"price" varchar,
  	"currency" varchar DEFAULT '€',
  	"period" "enum_pages_blocks_pricing_plans_period" DEFAULT 'month',
  	"cta_label" varchar DEFAULT 'Get Started',
  	"cta_url" varchar,
  	"badge" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"show_comparison" boolean DEFAULT false,
  	"spacing_padding_top" "enum_pages_blocks_pricing_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_pricing_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_pricing_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"prefix" varchar,
  	"suffix" varchar,
  	"label" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum_pages_blocks_stats_layout" DEFAULT 'row',
  	"animated" boolean DEFAULT true,
  	"spacing_padding_top" "enum_pages_blocks_stats_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_stats_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_stats_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_team_members_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_pages_blocks_team_members_social_platform",
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"bio" varchar
  );
  
  CREATE TABLE "pages_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"columns" "enum_pages_blocks_team_columns" DEFAULT '4',
  	"spacing_padding_top" "enum_pages_blocks_team_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_team_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_team_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_accordion_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"default_open" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"allow_multiple" boolean DEFAULT false,
  	"spacing_padding_top" "enum_pages_blocks_accordion_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_accordion_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_accordion_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" varchar,
  	"content" jsonb
  );
  
  CREATE TABLE "pages_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"default_tab" numeric DEFAULT 0,
  	"spacing_padding_top" "enum_pages_blocks_tabs_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_tabs_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_tabs_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_logo_cloud_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"name" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"style" "enum_pages_blocks_logo_cloud_style" DEFAULT 'grid',
  	"grayscale" boolean DEFAULT true,
  	"columns" "enum_pages_blocks_logo_cloud_columns" DEFAULT '4',
  	"spacing_padding_top" "enum_pages_blocks_logo_cloud_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_logo_cloud_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_logo_cloud_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_timeline_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" varchar,
  	"title" varchar,
  	"description" jsonb,
  	"icon" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"orientation" "enum_pages_blocks_timeline_orientation" DEFAULT 'vertical',
  	"alternating" boolean DEFAULT true,
  	"spacing_padding_top" "enum_pages_blocks_timeline_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_timeline_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_timeline_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_pages_blocks_video_source" DEFAULT 'youtube',
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"autoplay" boolean DEFAULT false,
  	"loop" boolean DEFAULT false,
  	"muted" boolean DEFAULT false,
  	"controls" boolean DEFAULT true,
  	"aspect_ratio" "enum_pages_blocks_video_aspect_ratio" DEFAULT '16:9',
  	"spacing_padding_top" "enum_pages_blocks_video_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_video_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_video_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"latitude" numeric,
  	"longitude" numeric,
  	"zoom" numeric DEFAULT 14,
  	"height" "enum_pages_blocks_map_height" DEFAULT 'medium',
  	"style" "enum_pages_blocks_map_style" DEFAULT 'roadmap',
  	"marker" boolean DEFAULT true,
  	"address" varchar,
  	"spacing_padding_top" "enum_pages_blocks_map_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_map_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_divider_style" DEFAULT 'line',
  	"width" "enum_pages_blocks_divider_width" DEFAULT 'full',
  	"color" varchar DEFAULT 'border-gray-200',
  	"spacing_padding_top" "enum_pages_blocks_divider_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_divider_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"height_desktop" "enum_pages_blocks_spacer_height_desktop" DEFAULT 'medium',
  	"height_tablet" "enum_pages_blocks_spacer_height_tablet",
  	"height_mobile" "enum_pages_blocks_spacer_height_mobile",
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"title" varchar,
  	"aspect_ratio" "enum_pages_blocks_embed_aspect_ratio" DEFAULT '16:9',
  	"allow_fullscreen" boolean DEFAULT true,
  	"spacing_padding_top" "enum_pages_blocks_embed_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_embed_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_table_headers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"align" "enum_pages_blocks_table_headers_align" DEFAULT 'left'
  );
  
  CREATE TABLE "pages_blocks_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"caption" varchar,
  	"striped" boolean DEFAULT true,
  	"bordered" boolean DEFAULT false,
  	"compact" boolean DEFAULT false,
  	"spacing_padding_top" "enum_pages_blocks_table_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_table_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_table_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_icon_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "pages_blocks_icon_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"layout" "enum_pages_blocks_icon_list_layout" DEFAULT 'list',
  	"icon_style" "enum_pages_blocks_icon_list_icon_style" DEFAULT 'circle',
  	"icon_color" "enum_pages_blocks_icon_list_icon_color" DEFAULT 'primary',
  	"spacing_padding_top" "enum_pages_blocks_icon_list_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_icon_list_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_icon_list_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_social_links_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_pages_blocks_social_links_links_platform",
  	"url" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"style" "enum_pages_blocks_social_links_style" DEFAULT 'icons',
  	"size" "enum_pages_blocks_social_links_size" DEFAULT 'medium',
  	"alignment" "enum_pages_blocks_social_links_alignment" DEFAULT 'center',
  	"spacing_padding_top" "enum_pages_blocks_social_links_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_social_links_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_social_links_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Subscribe to our newsletter',
  	"description" varchar DEFAULT 'Get the latest updates delivered to your inbox.',
  	"placeholder" varchar DEFAULT 'Enter your email',
  	"button_text" varchar DEFAULT 'Subscribe',
  	"success_message" varchar DEFAULT 'Thank you for subscribing!',
  	"style" "enum_pages_blocks_newsletter_style" DEFAULT 'inline',
  	"show_privacy_note" boolean DEFAULT true,
  	"privacy_note" varchar DEFAULT 'We respect your privacy. Unsubscribe at any time.',
  	"form_action" varchar,
  	"spacing_padding_top" "enum_pages_blocks_newsletter_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_newsletter_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum_pages_blocks_newsletter_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_hero_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_hero_buttons_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"alignment" "enum__pages_v_blocks_hero_alignment" DEFAULT 'center',
  	"height" "enum__pages_v_blocks_hero_height" DEFAULT 'auto',
  	"background_type" "enum__pages_v_blocks_hero_background_type" DEFAULT 'color',
  	"background_color" varchar,
  	"background_image_id" integer,
  	"background_video" varchar,
  	"overlay" boolean DEFAULT true,
  	"overlay_opacity" numeric DEFAULT 50,
  	"text_color" "enum__pages_v_blocks_hero_text_color" DEFAULT 'light',
  	"spacing_padding_top" "enum__pages_v_blocks_hero_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_hero_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_hero_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"caption" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum__pages_v_blocks_gallery_layout" DEFAULT 'grid',
  	"columns" "enum__pages_v_blocks_gallery_columns" DEFAULT '3',
  	"gap" "enum__pages_v_blocks_gallery_gap" DEFAULT 'medium',
  	"lightbox" boolean DEFAULT true,
  	"aspect_ratio" "enum__pages_v_blocks_gallery_aspect_ratio" DEFAULT 'auto',
  	"spacing_padding_top" "enum__pages_v_blocks_gallery_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_gallery_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_gallery_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonial_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"author" varchar,
  	"role" varchar,
  	"avatar_id" integer,
  	"rating" numeric DEFAULT 5,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"layout" "enum__pages_v_blocks_testimonial_layout" DEFAULT 'grid',
  	"columns" "enum__pages_v_blocks_testimonial_columns" DEFAULT '3',
  	"show_rating" boolean DEFAULT true,
  	"spacing_padding_top" "enum__pages_v_blocks_testimonial_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_testimonial_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_testimonial_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"allow_multiple" boolean DEFAULT false,
  	"generate_schema" boolean DEFAULT true,
  	"spacing_padding_top" "enum__pages_v_blocks_faq_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_faq_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_faq_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_plans_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"feature" varchar,
  	"included" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_plans" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"highlighted" boolean DEFAULT false,
  	"description" varchar,
  	"price" varchar,
  	"currency" varchar DEFAULT '€',
  	"period" "enum__pages_v_blocks_pricing_plans_period" DEFAULT 'month',
  	"cta_label" varchar DEFAULT 'Get Started',
  	"cta_url" varchar,
  	"badge" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"show_comparison" boolean DEFAULT false,
  	"spacing_padding_top" "enum__pages_v_blocks_pricing_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_pricing_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_pricing_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"prefix" varchar,
  	"suffix" varchar,
  	"label" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"layout" "enum__pages_v_blocks_stats_layout" DEFAULT 'row',
  	"animated" boolean DEFAULT true,
  	"spacing_padding_top" "enum__pages_v_blocks_stats_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_stats_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_stats_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_members_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"platform" "enum__pages_v_blocks_team_members_social_platform",
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"bio" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"columns" "enum__pages_v_blocks_team_columns" DEFAULT '4',
  	"spacing_padding_top" "enum__pages_v_blocks_team_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_team_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_team_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_accordion_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"default_open" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"allow_multiple" boolean DEFAULT false,
  	"spacing_padding_top" "enum__pages_v_blocks_accordion_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_accordion_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_accordion_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"icon" varchar,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"default_tab" numeric DEFAULT 0,
  	"spacing_padding_top" "enum__pages_v_blocks_tabs_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_tabs_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_tabs_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logo_cloud_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"name" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logo_cloud" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"style" "enum__pages_v_blocks_logo_cloud_style" DEFAULT 'grid',
  	"grayscale" boolean DEFAULT true,
  	"columns" "enum__pages_v_blocks_logo_cloud_columns" DEFAULT '4',
  	"spacing_padding_top" "enum__pages_v_blocks_logo_cloud_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_logo_cloud_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_logo_cloud_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_timeline_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" varchar,
  	"title" varchar,
  	"description" jsonb,
  	"icon" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"orientation" "enum__pages_v_blocks_timeline_orientation" DEFAULT 'vertical',
  	"alternating" boolean DEFAULT true,
  	"spacing_padding_top" "enum__pages_v_blocks_timeline_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_timeline_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_timeline_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__pages_v_blocks_video_source" DEFAULT 'youtube',
  	"url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"autoplay" boolean DEFAULT false,
  	"loop" boolean DEFAULT false,
  	"muted" boolean DEFAULT false,
  	"controls" boolean DEFAULT true,
  	"aspect_ratio" "enum__pages_v_blocks_video_aspect_ratio" DEFAULT '16:9',
  	"spacing_padding_top" "enum__pages_v_blocks_video_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_video_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_video_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"latitude" numeric,
  	"longitude" numeric,
  	"zoom" numeric DEFAULT 14,
  	"height" "enum__pages_v_blocks_map_height" DEFAULT 'medium',
  	"style" "enum__pages_v_blocks_map_style" DEFAULT 'roadmap',
  	"marker" boolean DEFAULT true,
  	"address" varchar,
  	"spacing_padding_top" "enum__pages_v_blocks_map_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_map_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_divider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_divider_style" DEFAULT 'line',
  	"width" "enum__pages_v_blocks_divider_width" DEFAULT 'full',
  	"color" varchar DEFAULT 'border-gray-200',
  	"spacing_padding_top" "enum__pages_v_blocks_divider_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_divider_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_spacer" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"height_desktop" "enum__pages_v_blocks_spacer_height_desktop" DEFAULT 'medium',
  	"height_tablet" "enum__pages_v_blocks_spacer_height_tablet",
  	"height_mobile" "enum__pages_v_blocks_spacer_height_mobile",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"title" varchar,
  	"aspect_ratio" "enum__pages_v_blocks_embed_aspect_ratio" DEFAULT '16:9',
  	"allow_fullscreen" boolean DEFAULT true,
  	"spacing_padding_top" "enum__pages_v_blocks_embed_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_embed_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_table_headers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"align" "enum__pages_v_blocks_table_headers_align" DEFAULT 'left',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_table_rows_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_table_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"caption" varchar,
  	"striped" boolean DEFAULT true,
  	"bordered" boolean DEFAULT false,
  	"compact" boolean DEFAULT false,
  	"spacing_padding_top" "enum__pages_v_blocks_table_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_table_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_table_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_icon_list_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_icon_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"layout" "enum__pages_v_blocks_icon_list_layout" DEFAULT 'list',
  	"icon_style" "enum__pages_v_blocks_icon_list_icon_style" DEFAULT 'circle',
  	"icon_color" "enum__pages_v_blocks_icon_list_icon_color" DEFAULT 'primary',
  	"spacing_padding_top" "enum__pages_v_blocks_icon_list_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_icon_list_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_icon_list_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_social_links_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"platform" "enum__pages_v_blocks_social_links_links_platform",
  	"url" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"style" "enum__pages_v_blocks_social_links_style" DEFAULT 'icons',
  	"size" "enum__pages_v_blocks_social_links_size" DEFAULT 'medium',
  	"alignment" "enum__pages_v_blocks_social_links_alignment" DEFAULT 'center',
  	"spacing_padding_top" "enum__pages_v_blocks_social_links_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_social_links_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_social_links_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar DEFAULT 'Subscribe to our newsletter',
  	"description" varchar DEFAULT 'Get the latest updates delivered to your inbox.',
  	"placeholder" varchar DEFAULT 'Enter your email',
  	"button_text" varchar DEFAULT 'Subscribe',
  	"success_message" varchar DEFAULT 'Thank you for subscribing!',
  	"style" "enum__pages_v_blocks_newsletter_style" DEFAULT 'inline',
  	"show_privacy_note" boolean DEFAULT true,
  	"privacy_note" varchar DEFAULT 'We respect your privacy. Unsubscribe at any time.',
  	"form_action" varchar,
  	"spacing_padding_top" "enum__pages_v_blocks_newsletter_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_newsletter_spacing_padding_bottom" DEFAULT 'medium',
  	"animation_config_enabled" boolean DEFAULT true,
  	"animation_config_preset" "enum__pages_v_blocks_newsletter_animation_config_preset" DEFAULT 'fadeInUp',
  	"animation_config_duration" numeric DEFAULT 0.8,
  	"animation_config_delay" numeric DEFAULT 0,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_hero_buttons" ADD CONSTRAINT "pages_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonial_quotes" ADD CONSTRAINT "pages_blocks_testimonial_quotes_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonial_quotes" ADD CONSTRAINT "pages_blocks_testimonial_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonial"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonial" ADD CONSTRAINT "pages_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_plans_features" ADD CONSTRAINT "pages_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_plans" ADD CONSTRAINT "pages_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing" ADD CONSTRAINT "pages_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_stats" ADD CONSTRAINT "pages_blocks_stats_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats" ADD CONSTRAINT "pages_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_members_social" ADD CONSTRAINT "pages_blocks_team_members_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_members" ADD CONSTRAINT "pages_blocks_team_members_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_members" ADD CONSTRAINT "pages_blocks_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team" ADD CONSTRAINT "pages_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_accordion_items" ADD CONSTRAINT "pages_blocks_accordion_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_accordion" ADD CONSTRAINT "pages_blocks_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_tabs_tabs" ADD CONSTRAINT "pages_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_tabs" ADD CONSTRAINT "pages_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_cloud_logos" ADD CONSTRAINT "pages_blocks_logo_cloud_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_cloud_logos" ADD CONSTRAINT "pages_blocks_logo_cloud_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logo_cloud"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_cloud" ADD CONSTRAINT "pages_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_events" ADD CONSTRAINT "pages_blocks_timeline_events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_events" ADD CONSTRAINT "pages_blocks_timeline_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline" ADD CONSTRAINT "pages_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_map" ADD CONSTRAINT "pages_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_divider" ADD CONSTRAINT "pages_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_spacer" ADD CONSTRAINT "pages_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_embed" ADD CONSTRAINT "pages_blocks_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table_headers" ADD CONSTRAINT "pages_blocks_table_headers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table_rows_cells" ADD CONSTRAINT "pages_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table_rows" ADD CONSTRAINT "pages_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_table" ADD CONSTRAINT "pages_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_list_items" ADD CONSTRAINT "pages_blocks_icon_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_icon_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_list" ADD CONSTRAINT "pages_blocks_icon_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_social_links_links" ADD CONSTRAINT "pages_blocks_social_links_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_social_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_social_links" ADD CONSTRAINT "pages_blocks_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_newsletter" ADD CONSTRAINT "pages_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_buttons" ADD CONSTRAINT "_pages_v_blocks_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero" ADD CONSTRAINT "_pages_v_blocks_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonial_quotes" ADD CONSTRAINT "_pages_v_blocks_testimonial_quotes_avatar_id_media_id_fk" FOREIGN KEY ("avatar_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonial_quotes" ADD CONSTRAINT "_pages_v_blocks_testimonial_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_testimonial"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonial" ADD CONSTRAINT "_pages_v_blocks_testimonial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_plans_features" ADD CONSTRAINT "_pages_v_blocks_pricing_plans_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_plans"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_plans" ADD CONSTRAINT "_pages_v_blocks_pricing_plans_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing" ADD CONSTRAINT "_pages_v_blocks_pricing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_stats" ADD CONSTRAINT "_pages_v_blocks_stats_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats" ADD CONSTRAINT "_pages_v_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_members_social" ADD CONSTRAINT "_pages_v_blocks_team_members_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_members" ADD CONSTRAINT "_pages_v_blocks_team_members_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_members" ADD CONSTRAINT "_pages_v_blocks_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team" ADD CONSTRAINT "_pages_v_blocks_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_accordion_items" ADD CONSTRAINT "_pages_v_blocks_accordion_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_accordion" ADD CONSTRAINT "_pages_v_blocks_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tabs_tabs" ADD CONSTRAINT "_pages_v_blocks_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tabs" ADD CONSTRAINT "_pages_v_blocks_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_cloud_logos" ADD CONSTRAINT "_pages_v_blocks_logo_cloud_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_cloud_logos" ADD CONSTRAINT "_pages_v_blocks_logo_cloud_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logo_cloud"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_cloud" ADD CONSTRAINT "_pages_v_blocks_logo_cloud_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_events" ADD CONSTRAINT "_pages_v_blocks_timeline_events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_events" ADD CONSTRAINT "_pages_v_blocks_timeline_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline" ADD CONSTRAINT "_pages_v_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map" ADD CONSTRAINT "_pages_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_divider" ADD CONSTRAINT "_pages_v_blocks_divider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_spacer" ADD CONSTRAINT "_pages_v_blocks_spacer_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_embed" ADD CONSTRAINT "_pages_v_blocks_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table_headers" ADD CONSTRAINT "_pages_v_blocks_table_headers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table_rows_cells" ADD CONSTRAINT "_pages_v_blocks_table_rows_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_table_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table_rows" ADD CONSTRAINT "_pages_v_blocks_table_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_table" ADD CONSTRAINT "_pages_v_blocks_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_list_items" ADD CONSTRAINT "_pages_v_blocks_icon_list_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_icon_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_list" ADD CONSTRAINT "_pages_v_blocks_icon_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_social_links_links" ADD CONSTRAINT "_pages_v_blocks_social_links_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_social_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_social_links" ADD CONSTRAINT "_pages_v_blocks_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_newsletter" ADD CONSTRAINT "_pages_v_blocks_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_buttons_order_idx" ON "pages_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_buttons_parent_id_idx" ON "pages_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_order_idx" ON "pages_blocks_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_parent_id_idx" ON "pages_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_path_idx" ON "pages_blocks_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_hero_background_image_idx" ON "pages_blocks_hero" USING btree ("background_image_id");
  CREATE INDEX "pages_blocks_gallery_images_order_idx" ON "pages_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_images_parent_id_idx" ON "pages_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_images_image_idx" ON "pages_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_testimonial_quotes_order_idx" ON "pages_blocks_testimonial_quotes" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonial_quotes_parent_id_idx" ON "pages_blocks_testimonial_quotes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonial_quotes_avatar_idx" ON "pages_blocks_testimonial_quotes" USING btree ("avatar_id");
  CREATE INDEX "pages_blocks_testimonial_order_idx" ON "pages_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonial_parent_id_idx" ON "pages_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonial_path_idx" ON "pages_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_pricing_plans_features_order_idx" ON "pages_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_plans_features_parent_id_idx" ON "pages_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_plans_order_idx" ON "pages_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_plans_parent_id_idx" ON "pages_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_order_idx" ON "pages_blocks_pricing" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_parent_id_idx" ON "pages_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_path_idx" ON "pages_blocks_pricing" USING btree ("_path");
  CREATE INDEX "pages_blocks_stats_stats_order_idx" ON "pages_blocks_stats_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_stats_parent_id_idx" ON "pages_blocks_stats_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_order_idx" ON "pages_blocks_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_parent_id_idx" ON "pages_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_path_idx" ON "pages_blocks_stats" USING btree ("_path");
  CREATE INDEX "pages_blocks_team_members_social_order_idx" ON "pages_blocks_team_members_social" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_members_social_parent_id_idx" ON "pages_blocks_team_members_social" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_members_order_idx" ON "pages_blocks_team_members" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_members_parent_id_idx" ON "pages_blocks_team_members" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_members_image_idx" ON "pages_blocks_team_members" USING btree ("image_id");
  CREATE INDEX "pages_blocks_team_order_idx" ON "pages_blocks_team" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_parent_id_idx" ON "pages_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_path_idx" ON "pages_blocks_team" USING btree ("_path");
  CREATE INDEX "pages_blocks_accordion_items_order_idx" ON "pages_blocks_accordion_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_accordion_items_parent_id_idx" ON "pages_blocks_accordion_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_accordion_order_idx" ON "pages_blocks_accordion" USING btree ("_order");
  CREATE INDEX "pages_blocks_accordion_parent_id_idx" ON "pages_blocks_accordion" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_accordion_path_idx" ON "pages_blocks_accordion" USING btree ("_path");
  CREATE INDEX "pages_blocks_tabs_tabs_order_idx" ON "pages_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "pages_blocks_tabs_tabs_parent_id_idx" ON "pages_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tabs_order_idx" ON "pages_blocks_tabs" USING btree ("_order");
  CREATE INDEX "pages_blocks_tabs_parent_id_idx" ON "pages_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tabs_path_idx" ON "pages_blocks_tabs" USING btree ("_path");
  CREATE INDEX "pages_blocks_logo_cloud_logos_order_idx" ON "pages_blocks_logo_cloud_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_cloud_logos_parent_id_idx" ON "pages_blocks_logo_cloud_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_cloud_logos_logo_idx" ON "pages_blocks_logo_cloud_logos" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_logo_cloud_order_idx" ON "pages_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_cloud_parent_id_idx" ON "pages_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_cloud_path_idx" ON "pages_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "pages_blocks_timeline_events_order_idx" ON "pages_blocks_timeline_events" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_events_parent_id_idx" ON "pages_blocks_timeline_events" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_events_image_idx" ON "pages_blocks_timeline_events" USING btree ("image_id");
  CREATE INDEX "pages_blocks_timeline_order_idx" ON "pages_blocks_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_parent_id_idx" ON "pages_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_path_idx" ON "pages_blocks_timeline" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_order_idx" ON "pages_blocks_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_parent_id_idx" ON "pages_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_path_idx" ON "pages_blocks_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_poster_idx" ON "pages_blocks_video" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_map_order_idx" ON "pages_blocks_map" USING btree ("_order");
  CREATE INDEX "pages_blocks_map_parent_id_idx" ON "pages_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_map_path_idx" ON "pages_blocks_map" USING btree ("_path");
  CREATE INDEX "pages_blocks_divider_order_idx" ON "pages_blocks_divider" USING btree ("_order");
  CREATE INDEX "pages_blocks_divider_parent_id_idx" ON "pages_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_divider_path_idx" ON "pages_blocks_divider" USING btree ("_path");
  CREATE INDEX "pages_blocks_spacer_order_idx" ON "pages_blocks_spacer" USING btree ("_order");
  CREATE INDEX "pages_blocks_spacer_parent_id_idx" ON "pages_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_spacer_path_idx" ON "pages_blocks_spacer" USING btree ("_path");
  CREATE INDEX "pages_blocks_embed_order_idx" ON "pages_blocks_embed" USING btree ("_order");
  CREATE INDEX "pages_blocks_embed_parent_id_idx" ON "pages_blocks_embed" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_embed_path_idx" ON "pages_blocks_embed" USING btree ("_path");
  CREATE INDEX "pages_blocks_table_headers_order_idx" ON "pages_blocks_table_headers" USING btree ("_order");
  CREATE INDEX "pages_blocks_table_headers_parent_id_idx" ON "pages_blocks_table_headers" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_table_rows_cells_order_idx" ON "pages_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "pages_blocks_table_rows_cells_parent_id_idx" ON "pages_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_table_rows_order_idx" ON "pages_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_table_rows_parent_id_idx" ON "pages_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_table_order_idx" ON "pages_blocks_table" USING btree ("_order");
  CREATE INDEX "pages_blocks_table_parent_id_idx" ON "pages_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_table_path_idx" ON "pages_blocks_table" USING btree ("_path");
  CREATE INDEX "pages_blocks_icon_list_items_order_idx" ON "pages_blocks_icon_list_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_list_items_parent_id_idx" ON "pages_blocks_icon_list_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_list_order_idx" ON "pages_blocks_icon_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_list_parent_id_idx" ON "pages_blocks_icon_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_list_path_idx" ON "pages_blocks_icon_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_social_links_links_order_idx" ON "pages_blocks_social_links_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_social_links_links_parent_id_idx" ON "pages_blocks_social_links_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_social_links_order_idx" ON "pages_blocks_social_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_social_links_parent_id_idx" ON "pages_blocks_social_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_social_links_path_idx" ON "pages_blocks_social_links" USING btree ("_path");
  CREATE INDEX "pages_blocks_newsletter_order_idx" ON "pages_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "pages_blocks_newsletter_parent_id_idx" ON "pages_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_newsletter_path_idx" ON "pages_blocks_newsletter" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_buttons_order_idx" ON "_pages_v_blocks_hero_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_buttons_parent_id_idx" ON "_pages_v_blocks_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_order_idx" ON "_pages_v_blocks_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_parent_id_idx" ON "_pages_v_blocks_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_path_idx" ON "_pages_v_blocks_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_hero_background_image_idx" ON "_pages_v_blocks_hero" USING btree ("background_image_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_order_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_images_parent_id_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_image_idx" ON "_pages_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_testimonial_quotes_order_idx" ON "_pages_v_blocks_testimonial_quotes" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonial_quotes_parent_id_idx" ON "_pages_v_blocks_testimonial_quotes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonial_quotes_avatar_idx" ON "_pages_v_blocks_testimonial_quotes" USING btree ("avatar_id");
  CREATE INDEX "_pages_v_blocks_testimonial_order_idx" ON "_pages_v_blocks_testimonial" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonial_parent_id_idx" ON "_pages_v_blocks_testimonial" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonial_path_idx" ON "_pages_v_blocks_testimonial" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pricing_plans_features_order_idx" ON "_pages_v_blocks_pricing_plans_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_plans_features_parent_id_idx" ON "_pages_v_blocks_pricing_plans_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_plans_order_idx" ON "_pages_v_blocks_pricing_plans" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_plans_parent_id_idx" ON "_pages_v_blocks_pricing_plans" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_order_idx" ON "_pages_v_blocks_pricing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_parent_id_idx" ON "_pages_v_blocks_pricing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_path_idx" ON "_pages_v_blocks_pricing" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_stats_stats_order_idx" ON "_pages_v_blocks_stats_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_stats_parent_id_idx" ON "_pages_v_blocks_stats_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_order_idx" ON "_pages_v_blocks_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_parent_id_idx" ON "_pages_v_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_path_idx" ON "_pages_v_blocks_stats" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_team_members_social_order_idx" ON "_pages_v_blocks_team_members_social" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_members_social_parent_id_idx" ON "_pages_v_blocks_team_members_social" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_members_order_idx" ON "_pages_v_blocks_team_members" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_members_parent_id_idx" ON "_pages_v_blocks_team_members" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_members_image_idx" ON "_pages_v_blocks_team_members" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_team_order_idx" ON "_pages_v_blocks_team" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_parent_id_idx" ON "_pages_v_blocks_team" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_path_idx" ON "_pages_v_blocks_team" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_accordion_items_order_idx" ON "_pages_v_blocks_accordion_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_accordion_items_parent_id_idx" ON "_pages_v_blocks_accordion_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_accordion_order_idx" ON "_pages_v_blocks_accordion" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_accordion_parent_id_idx" ON "_pages_v_blocks_accordion" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_accordion_path_idx" ON "_pages_v_blocks_accordion" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_tabs_tabs_order_idx" ON "_pages_v_blocks_tabs_tabs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tabs_tabs_parent_id_idx" ON "_pages_v_blocks_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tabs_order_idx" ON "_pages_v_blocks_tabs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tabs_parent_id_idx" ON "_pages_v_blocks_tabs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tabs_path_idx" ON "_pages_v_blocks_tabs" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_logo_cloud_logos_order_idx" ON "_pages_v_blocks_logo_cloud_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_cloud_logos_parent_id_idx" ON "_pages_v_blocks_logo_cloud_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_cloud_logos_logo_idx" ON "_pages_v_blocks_logo_cloud_logos" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_logo_cloud_order_idx" ON "_pages_v_blocks_logo_cloud" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_cloud_parent_id_idx" ON "_pages_v_blocks_logo_cloud" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_cloud_path_idx" ON "_pages_v_blocks_logo_cloud" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_timeline_events_order_idx" ON "_pages_v_blocks_timeline_events" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_events_parent_id_idx" ON "_pages_v_blocks_timeline_events" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_events_image_idx" ON "_pages_v_blocks_timeline_events" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_timeline_order_idx" ON "_pages_v_blocks_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_parent_id_idx" ON "_pages_v_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_path_idx" ON "_pages_v_blocks_timeline" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_order_idx" ON "_pages_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_parent_id_idx" ON "_pages_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_path_idx" ON "_pages_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_poster_idx" ON "_pages_v_blocks_video" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_map_order_idx" ON "_pages_v_blocks_map" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_map_parent_id_idx" ON "_pages_v_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_map_path_idx" ON "_pages_v_blocks_map" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_divider_order_idx" ON "_pages_v_blocks_divider" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_divider_parent_id_idx" ON "_pages_v_blocks_divider" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_divider_path_idx" ON "_pages_v_blocks_divider" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_spacer_order_idx" ON "_pages_v_blocks_spacer" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_spacer_parent_id_idx" ON "_pages_v_blocks_spacer" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_spacer_path_idx" ON "_pages_v_blocks_spacer" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_embed_order_idx" ON "_pages_v_blocks_embed" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_embed_parent_id_idx" ON "_pages_v_blocks_embed" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_embed_path_idx" ON "_pages_v_blocks_embed" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_table_headers_order_idx" ON "_pages_v_blocks_table_headers" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_table_headers_parent_id_idx" ON "_pages_v_blocks_table_headers" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_table_rows_cells_order_idx" ON "_pages_v_blocks_table_rows_cells" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_table_rows_cells_parent_id_idx" ON "_pages_v_blocks_table_rows_cells" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_table_rows_order_idx" ON "_pages_v_blocks_table_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_table_rows_parent_id_idx" ON "_pages_v_blocks_table_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_table_order_idx" ON "_pages_v_blocks_table" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_table_parent_id_idx" ON "_pages_v_blocks_table" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_table_path_idx" ON "_pages_v_blocks_table" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_icon_list_items_order_idx" ON "_pages_v_blocks_icon_list_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_list_items_parent_id_idx" ON "_pages_v_blocks_icon_list_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_list_order_idx" ON "_pages_v_blocks_icon_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_list_parent_id_idx" ON "_pages_v_blocks_icon_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_list_path_idx" ON "_pages_v_blocks_icon_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_social_links_links_order_idx" ON "_pages_v_blocks_social_links_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_social_links_links_parent_id_idx" ON "_pages_v_blocks_social_links_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_social_links_order_idx" ON "_pages_v_blocks_social_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_social_links_parent_id_idx" ON "_pages_v_blocks_social_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_social_links_path_idx" ON "_pages_v_blocks_social_links" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_newsletter_order_idx" ON "_pages_v_blocks_newsletter" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_newsletter_parent_id_idx" ON "_pages_v_blocks_newsletter" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_newsletter_path_idx" ON "_pages_v_blocks_newsletter" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero_buttons" CASCADE;
  DROP TABLE "pages_blocks_hero" CASCADE;
  DROP TABLE "pages_blocks_gallery_images" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_testimonial_quotes" CASCADE;
  DROP TABLE "pages_blocks_testimonial" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "pages_blocks_pricing_plans" CASCADE;
  DROP TABLE "pages_blocks_pricing" CASCADE;
  DROP TABLE "pages_blocks_stats_stats" CASCADE;
  DROP TABLE "pages_blocks_stats" CASCADE;
  DROP TABLE "pages_blocks_team_members_social" CASCADE;
  DROP TABLE "pages_blocks_team_members" CASCADE;
  DROP TABLE "pages_blocks_team" CASCADE;
  DROP TABLE "pages_blocks_accordion_items" CASCADE;
  DROP TABLE "pages_blocks_accordion" CASCADE;
  DROP TABLE "pages_blocks_tabs_tabs" CASCADE;
  DROP TABLE "pages_blocks_tabs" CASCADE;
  DROP TABLE "pages_blocks_logo_cloud_logos" CASCADE;
  DROP TABLE "pages_blocks_logo_cloud" CASCADE;
  DROP TABLE "pages_blocks_timeline_events" CASCADE;
  DROP TABLE "pages_blocks_timeline" CASCADE;
  DROP TABLE "pages_blocks_video" CASCADE;
  DROP TABLE "pages_blocks_map" CASCADE;
  DROP TABLE "pages_blocks_divider" CASCADE;
  DROP TABLE "pages_blocks_spacer" CASCADE;
  DROP TABLE "pages_blocks_embed" CASCADE;
  DROP TABLE "pages_blocks_table_headers" CASCADE;
  DROP TABLE "pages_blocks_table_rows_cells" CASCADE;
  DROP TABLE "pages_blocks_table_rows" CASCADE;
  DROP TABLE "pages_blocks_table" CASCADE;
  DROP TABLE "pages_blocks_icon_list_items" CASCADE;
  DROP TABLE "pages_blocks_icon_list" CASCADE;
  DROP TABLE "pages_blocks_social_links_links" CASCADE;
  DROP TABLE "pages_blocks_social_links" CASCADE;
  DROP TABLE "pages_blocks_newsletter" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonial_quotes" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonial" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_plans_features" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_plans" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_team_members_social" CASCADE;
  DROP TABLE "_pages_v_blocks_team_members" CASCADE;
  DROP TABLE "_pages_v_blocks_team" CASCADE;
  DROP TABLE "_pages_v_blocks_accordion_items" CASCADE;
  DROP TABLE "_pages_v_blocks_accordion" CASCADE;
  DROP TABLE "_pages_v_blocks_tabs_tabs" CASCADE;
  DROP TABLE "_pages_v_blocks_tabs" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_cloud_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_cloud" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_events" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline" CASCADE;
  DROP TABLE "_pages_v_blocks_video" CASCADE;
  DROP TABLE "_pages_v_blocks_map" CASCADE;
  DROP TABLE "_pages_v_blocks_divider" CASCADE;
  DROP TABLE "_pages_v_blocks_spacer" CASCADE;
  DROP TABLE "_pages_v_blocks_embed" CASCADE;
  DROP TABLE "_pages_v_blocks_table_headers" CASCADE;
  DROP TABLE "_pages_v_blocks_table_rows_cells" CASCADE;
  DROP TABLE "_pages_v_blocks_table_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_table" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_list_items" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_list" CASCADE;
  DROP TABLE "_pages_v_blocks_social_links_links" CASCADE;
  DROP TABLE "_pages_v_blocks_social_links" CASCADE;
  DROP TABLE "_pages_v_blocks_newsletter" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum_pages_blocks_hero_buttons_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_hero_alignment";
  DROP TYPE "public"."enum_pages_blocks_hero_height";
  DROP TYPE "public"."enum_pages_blocks_hero_background_type";
  DROP TYPE "public"."enum_pages_blocks_hero_text_color";
  DROP TYPE "public"."enum_pages_blocks_hero_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_hero_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_hero_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_gallery_layout";
  DROP TYPE "public"."enum_pages_blocks_gallery_columns";
  DROP TYPE "public"."enum_pages_blocks_gallery_gap";
  DROP TYPE "public"."enum_pages_blocks_gallery_aspect_ratio";
  DROP TYPE "public"."enum_pages_blocks_gallery_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_gallery_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_gallery_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_testimonial_layout";
  DROP TYPE "public"."enum_pages_blocks_testimonial_columns";
  DROP TYPE "public"."enum_pages_blocks_testimonial_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_testimonial_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_testimonial_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_faq_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_faq_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_faq_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_pricing_plans_period";
  DROP TYPE "public"."enum_pages_blocks_pricing_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_pricing_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_pricing_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_stats_layout";
  DROP TYPE "public"."enum_pages_blocks_stats_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_stats_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_stats_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_team_members_social_platform";
  DROP TYPE "public"."enum_pages_blocks_team_columns";
  DROP TYPE "public"."enum_pages_blocks_team_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_team_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_team_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_accordion_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_accordion_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_accordion_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_tabs_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_tabs_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_tabs_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_logo_cloud_style";
  DROP TYPE "public"."enum_pages_blocks_logo_cloud_columns";
  DROP TYPE "public"."enum_pages_blocks_logo_cloud_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_logo_cloud_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_logo_cloud_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_timeline_orientation";
  DROP TYPE "public"."enum_pages_blocks_timeline_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_timeline_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_timeline_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_video_source";
  DROP TYPE "public"."enum_pages_blocks_video_aspect_ratio";
  DROP TYPE "public"."enum_pages_blocks_video_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_video_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_video_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_map_height";
  DROP TYPE "public"."enum_pages_blocks_map_style";
  DROP TYPE "public"."enum_pages_blocks_map_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_map_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_divider_style";
  DROP TYPE "public"."enum_pages_blocks_divider_width";
  DROP TYPE "public"."enum_pages_blocks_divider_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_divider_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_spacer_height_desktop";
  DROP TYPE "public"."enum_pages_blocks_spacer_height_tablet";
  DROP TYPE "public"."enum_pages_blocks_spacer_height_mobile";
  DROP TYPE "public"."enum_pages_blocks_embed_aspect_ratio";
  DROP TYPE "public"."enum_pages_blocks_embed_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_embed_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_table_headers_align";
  DROP TYPE "public"."enum_pages_blocks_table_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_table_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_table_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_icon_list_layout";
  DROP TYPE "public"."enum_pages_blocks_icon_list_icon_style";
  DROP TYPE "public"."enum_pages_blocks_icon_list_icon_color";
  DROP TYPE "public"."enum_pages_blocks_icon_list_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_icon_list_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_icon_list_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_social_links_links_platform";
  DROP TYPE "public"."enum_pages_blocks_social_links_style";
  DROP TYPE "public"."enum_pages_blocks_social_links_size";
  DROP TYPE "public"."enum_pages_blocks_social_links_alignment";
  DROP TYPE "public"."enum_pages_blocks_social_links_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_social_links_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_social_links_animation_config_preset";
  DROP TYPE "public"."enum_pages_blocks_newsletter_style";
  DROP TYPE "public"."enum_pages_blocks_newsletter_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_newsletter_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_newsletter_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_hero_buttons_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_buttons_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_hero_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_hero_height";
  DROP TYPE "public"."enum__pages_v_blocks_hero_background_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_text_color";
  DROP TYPE "public"."enum__pages_v_blocks_hero_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_hero_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_hero_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_layout";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_columns";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_gap";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_aspect_ratio";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_gallery_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_testimonial_layout";
  DROP TYPE "public"."enum__pages_v_blocks_testimonial_columns";
  DROP TYPE "public"."enum__pages_v_blocks_testimonial_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_testimonial_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_testimonial_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_faq_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_faq_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_faq_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_plans_period";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_stats_layout";
  DROP TYPE "public"."enum__pages_v_blocks_stats_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_stats_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_stats_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_team_members_social_platform";
  DROP TYPE "public"."enum__pages_v_blocks_team_columns";
  DROP TYPE "public"."enum__pages_v_blocks_team_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_team_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_team_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_accordion_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_accordion_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_accordion_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_tabs_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_tabs_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_tabs_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_logo_cloud_style";
  DROP TYPE "public"."enum__pages_v_blocks_logo_cloud_columns";
  DROP TYPE "public"."enum__pages_v_blocks_logo_cloud_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_logo_cloud_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_logo_cloud_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_orientation";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_video_source";
  DROP TYPE "public"."enum__pages_v_blocks_video_aspect_ratio";
  DROP TYPE "public"."enum__pages_v_blocks_video_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_video_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_video_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_map_height";
  DROP TYPE "public"."enum__pages_v_blocks_map_style";
  DROP TYPE "public"."enum__pages_v_blocks_map_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_map_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_divider_style";
  DROP TYPE "public"."enum__pages_v_blocks_divider_width";
  DROP TYPE "public"."enum__pages_v_blocks_divider_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_divider_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_spacer_height_desktop";
  DROP TYPE "public"."enum__pages_v_blocks_spacer_height_tablet";
  DROP TYPE "public"."enum__pages_v_blocks_spacer_height_mobile";
  DROP TYPE "public"."enum__pages_v_blocks_embed_aspect_ratio";
  DROP TYPE "public"."enum__pages_v_blocks_embed_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_embed_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_table_headers_align";
  DROP TYPE "public"."enum__pages_v_blocks_table_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_table_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_table_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_icon_list_layout";
  DROP TYPE "public"."enum__pages_v_blocks_icon_list_icon_style";
  DROP TYPE "public"."enum__pages_v_blocks_icon_list_icon_color";
  DROP TYPE "public"."enum__pages_v_blocks_icon_list_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_icon_list_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_icon_list_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_social_links_links_platform";
  DROP TYPE "public"."enum__pages_v_blocks_social_links_style";
  DROP TYPE "public"."enum__pages_v_blocks_social_links_size";
  DROP TYPE "public"."enum__pages_v_blocks_social_links_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_social_links_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_social_links_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_social_links_animation_config_preset";
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_style";
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_newsletter_animation_config_preset";`)
}
