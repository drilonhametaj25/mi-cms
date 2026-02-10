import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_animated_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_buttons_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_floating_elements_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_split_text_style" AS ENUM('chars', 'words', 'lines');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_background_type" AS ENUM('image', 'video', 'color');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_height" AS ENUM('screen', 'threequarters', 'half', 'auto');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_text_color" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_pages_blocks_animated_hero_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_parallax_content_position" AS ENUM('top', 'center', 'bottom');
  CREATE TYPE "public"."enum_parallax_height" AS ENUM('viewport', '150vh', '200vh');
  CREATE TYPE "public"."enum_parallax_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_parallax_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_parallax_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_parallax_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_parallax_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_parallax_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_stag_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_stag_grid_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_stag_grid_stagger_direction" AS ENUM('top-left', 'top-right', 'bottom-left', 'bottom-right', 'center', 'random');
  CREATE TYPE "public"."enum_stag_grid_item_animation" AS ENUM('fadeIn', 'scaleIn', 'slideIn', 'flipIn');
  CREATE TYPE "public"."enum_stag_grid_hover_effect" AS ENUM('scale', 'lift', 'glow', 'none');
  CREATE TYPE "public"."enum_stag_grid_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_stag_grid_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_stag_grid_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_stag_grid_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_stag_grid_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_stag_grid_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_pages_blocks_marquee_content_type" AS ENUM('text', 'images', 'mixed');
  CREATE TYPE "public"."enum_pages_blocks_marquee_direction" AS ENUM('left', 'right', 'up', 'down');
  CREATE TYPE "public"."enum_pages_blocks_marquee_speed" AS ENUM('slow', 'medium', 'fast');
  CREATE TYPE "public"."enum_pages_blocks_marquee_text_size" AS ENUM('small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_marquee_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_marquee_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_marquee_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_pages_blocks_marquee_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_pages_blocks_marquee_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_pages_blocks_marquee_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_pages_blocks_counter_layout" AS ENUM('row', 'grid-2', 'grid-3', 'grid-4');
  CREATE TYPE "public"."enum_pages_blocks_counter_easing" AS ENUM('linear', 'easeOut', 'spring');
  CREATE TYPE "public"."enum_pages_blocks_counter_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_counter_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_counter_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_pages_blocks_counter_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_pages_blocks_counter_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_pages_blocks_counter_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_img_reveal_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_img_reveal_reveal_direction" AS ENUM('left', 'right', 'top', 'bottom', 'center', 'diagonal-tl', 'diagonal-tr');
  CREATE TYPE "public"."enum_img_reveal_reveal_style" AS ENUM('wipe', 'curtain', 'blinds', 'zoom');
  CREATE TYPE "public"."enum_img_reveal_aspect_ratio" AS ENUM('16:9', '4:3', '1:1', '21:9', '3:2', 'auto');
  CREATE TYPE "public"."enum_img_reveal_max_width" AS ENUM('full', 'large', 'medium', 'small');
  CREATE TYPE "public"."enum_img_reveal_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_img_reveal_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_img_reveal_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_img_reveal_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_img_reveal_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_img_reveal_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_kinetic_typo_style" AS ENUM('scale', 'rotate', 'wave', 'scatter', 'typewriter', 'glitch', 'blur');
  CREATE TYPE "public"."enum_kinetic_typo_split_by" AS ENUM('chars', 'words', 'lines');
  CREATE TYPE "public"."enum_kinetic_typo_text_size" AS ENUM('medium', 'large', 'xlarge', 'display');
  CREATE TYPE "public"."enum_kinetic_typo_text_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum_kinetic_typo_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_kinetic_typo_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_kinetic_typo_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_kinetic_typo_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_kinetic_typo_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_kinetic_typo_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_h_scroll_panels_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_h_scroll_panels_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_h_scroll_panels_text_color" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_h_scroll_panel_width" AS ENUM('100vw', '80vw', '60vw');
  CREATE TYPE "public"."enum_h_scroll_panel_height" AS ENUM('100vh', '80vh', '60vh');
  CREATE TYPE "public"."enum_h_scroll_progress_style" AS ENUM('bar', 'dots', 'numbers');
  CREATE TYPE "public"."enum_h_scroll_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_h_scroll_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_h_scroll_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_h_scroll_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_h_scroll_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_h_scroll_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_cards_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_tilt_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_card_style" AS ENUM('elevated', 'flat', 'outlined', 'glass');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_image_position" AS ENUM('top', 'background', 'left');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_pages_blocks_tilt_card_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_split_left_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_split_left_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_split_right_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_split_right_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_split_left_content_type" AS ENUM('text', 'image', 'video');
  CREATE TYPE "public"."enum_split_left_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum_split_right_content_type" AS ENUM('text', 'image', 'video');
  CREATE TYPE "public"."enum_split_right_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum_split_split_direction" AS ENUM('horizontal', 'vertical', 'diagonal');
  CREATE TYPE "public"."enum_split_split_ratio" AS ENUM('50-50', '40-60', '60-40', '33-67', '67-33');
  CREATE TYPE "public"."enum_split_animation_trigger" AS ENUM('scroll', 'hover');
  CREATE TYPE "public"."enum_split_reveal_style" AS ENUM('slide', 'clip', 'scale', 'fade');
  CREATE TYPE "public"."enum_split_height" AS ENUM('100vh', '80vh', '60vh', 'auto');
  CREATE TYPE "public"."enum_split_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_split_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_split_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_split_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_split_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_split_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_vid_show_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_vid_show_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_vid_show_video_source" AS ENUM('upload', 'url', 'youtube', 'vimeo');
  CREATE TYPE "public"."enum_vid_show_play_on" AS ENUM('click', 'scroll', 'hover', 'auto');
  CREATE TYPE "public"."enum_vid_show_aspect_ratio" AS ENUM('16:9', '21:9', '4:3', '1:1', '9:16');
  CREATE TYPE "public"."enum_vid_show_max_width" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum_vid_show_overlay_style" AS ENUM('none', 'gradient', 'dark', 'blur');
  CREATE TYPE "public"."enum_vid_show_play_button_style" AS ENUM('circle', 'rounded', 'minimal', 'large');
  CREATE TYPE "public"."enum_vid_show_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_vid_show_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_vid_show_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_vid_show_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_vid_show_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_vid_show_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_compare_orientation" AS ENUM('horizontal', 'vertical');
  CREATE TYPE "public"."enum_compare_slider_style" AS ENUM('line', 'handle', 'circle', 'arrows');
  CREATE TYPE "public"."enum_compare_aspect_ratio" AS ENUM('16:9', '4:3', '1:1', '3:2');
  CREATE TYPE "public"."enum_compare_max_width" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum_compare_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_compare_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_compare_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_compare_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_compare_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_compare_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_i_slider_slides_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_i_slider_slides_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum_i_slider_slides_text_color" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum_i_slider_transition" AS ENUM('fade', 'slide', 'zoom', 'flip', 'cube', 'parallax');
  CREATE TYPE "public"."enum_i_slider_aspect_ratio" AS ENUM('16:9', '21:9', '4:3', 'full');
  CREATE TYPE "public"."enum_i_slider_content_position" AS ENUM('center', 'bottom-left', 'bottom-center', 'bottom-right');
  CREATE TYPE "public"."enum_i_slider_overlay_style" AS ENUM('none', 'gradient', 'dark');
  CREATE TYPE "public"."enum_i_slider_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_i_slider_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_i_slider_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_i_slider_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_i_slider_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_i_slider_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_morph_svg_preset_shapes" AS ENUM('custom', 'geometric', 'blob', 'icons', 'waves');
  CREATE TYPE "public"."enum_morph_svg_morph_trigger" AS ENUM('scroll', 'interval', 'hover', 'click');
  CREATE TYPE "public"."enum_morph_svg_svg_size" AS ENUM('small', 'medium', 'large', 'xlarge', 'full');
  CREATE TYPE "public"."enum_morph_svg_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_morph_svg_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_morph_svg_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_morph_svg_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_morph_svg_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_morph_svg_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_scroll_prog_style" AS ENUM('bar', 'circle', 'dots', 'line', 'percentage');
  CREATE TYPE "public"."enum_scroll_prog_position" AS ENUM('top', 'bottom', 'left', 'right', 'floating');
  CREATE TYPE "public"."enum_scroll_prog_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum_scroll_prog_track_element" AS ENUM('page', 'section', 'next');
  CREATE TYPE "public"."enum_scroll_prog_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_scroll_prog_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_scroll_prog_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum_scroll_prog_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum_scroll_prog_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum_scroll_prog_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum_pages_blocks_featured_posts_layout" AS ENUM('hero-side', 'hero-stack', 'grid');
  CREATE TYPE "public"."enum_pages_blocks_featured_posts_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_featured_posts_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_post_carousel_source" AS ENUM('manual', 'recent', 'category');
  CREATE TYPE "public"."enum_pages_blocks_post_carousel_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_post_carousel_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_author_bio_social_links_platform" AS ENUM('twitter', 'linkedin', 'github', 'instagram', 'website');
  CREATE TYPE "public"."enum_pages_blocks_author_bio_layout" AS ENUM('horizontal', 'vertical', 'compact');
  CREATE TYPE "public"."enum_pages_blocks_author_bio_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_author_bio_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_source" AS ENUM('manual', 'category', 'featured', 'recent');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_gap" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_product_grid_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_product_card_layout" AS ENUM('minimal', 'detailed', 'horizontal');
  CREATE TYPE "public"."enum_pages_blocks_product_card_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_product_card_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_prod_showcase_layout" AS ENUM('hero', 'split', 'gallery');
  CREATE TYPE "public"."enum_pages_blocks_prod_showcase_background_color" AS ENUM('transparent', 'muted', 'primary', 'secondary');
  CREATE TYPE "public"."enum_pages_blocks_prod_showcase_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_prod_showcase_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_cart_block_style" AS ENUM('page', 'compact', 'mini');
  CREATE TYPE "public"."enum_pages_blocks_cart_block_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_pages_blocks_cart_block_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_buttons_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_buttons_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_floating_elements_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_split_text_style" AS ENUM('chars', 'words', 'lines');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_background_type" AS ENUM('image', 'video', 'color');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_alignment" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_height" AS ENUM('screen', 'threequarters', 'half', 'auto');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_text_color" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__pages_v_blocks_animated_hero_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__parallax_v_content_position" AS ENUM('top', 'center', 'bottom');
  CREATE TYPE "public"."enum__parallax_v_height" AS ENUM('viewport', '150vh', '200vh');
  CREATE TYPE "public"."enum__parallax_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__parallax_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__parallax_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__parallax_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__parallax_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__parallax_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__stag_grid_v_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__stag_grid_v_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum__stag_grid_v_stagger_direction" AS ENUM('top-left', 'top-right', 'bottom-left', 'bottom-right', 'center', 'random');
  CREATE TYPE "public"."enum__stag_grid_v_item_animation" AS ENUM('fadeIn', 'scaleIn', 'slideIn', 'flipIn');
  CREATE TYPE "public"."enum__stag_grid_v_hover_effect" AS ENUM('scale', 'lift', 'glow', 'none');
  CREATE TYPE "public"."enum__stag_grid_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__stag_grid_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__stag_grid_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__stag_grid_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__stag_grid_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__stag_grid_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_content_type" AS ENUM('text', 'images', 'mixed');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_direction" AS ENUM('left', 'right', 'up', 'down');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_speed" AS ENUM('slow', 'medium', 'fast');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_text_size" AS ENUM('small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__pages_v_blocks_counter_layout" AS ENUM('row', 'grid-2', 'grid-3', 'grid-4');
  CREATE TYPE "public"."enum__pages_v_blocks_counter_easing" AS ENUM('linear', 'easeOut', 'spring');
  CREATE TYPE "public"."enum__pages_v_blocks_counter_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_counter_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_counter_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__pages_v_blocks_counter_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__pages_v_blocks_counter_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__pages_v_blocks_counter_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__img_reveal_v_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__img_reveal_v_reveal_direction" AS ENUM('left', 'right', 'top', 'bottom', 'center', 'diagonal-tl', 'diagonal-tr');
  CREATE TYPE "public"."enum__img_reveal_v_reveal_style" AS ENUM('wipe', 'curtain', 'blinds', 'zoom');
  CREATE TYPE "public"."enum__img_reveal_v_aspect_ratio" AS ENUM('16:9', '4:3', '1:1', '21:9', '3:2', 'auto');
  CREATE TYPE "public"."enum__img_reveal_v_max_width" AS ENUM('full', 'large', 'medium', 'small');
  CREATE TYPE "public"."enum__img_reveal_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__img_reveal_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__img_reveal_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__img_reveal_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__img_reveal_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__img_reveal_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__kinetic_typo_v_style" AS ENUM('scale', 'rotate', 'wave', 'scatter', 'typewriter', 'glitch', 'blur');
  CREATE TYPE "public"."enum__kinetic_typo_v_split_by" AS ENUM('chars', 'words', 'lines');
  CREATE TYPE "public"."enum__kinetic_typo_v_text_size" AS ENUM('medium', 'large', 'xlarge', 'display');
  CREATE TYPE "public"."enum__kinetic_typo_v_text_align" AS ENUM('left', 'center', 'right');
  CREATE TYPE "public"."enum__kinetic_typo_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__kinetic_typo_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__kinetic_typo_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__kinetic_typo_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__kinetic_typo_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__kinetic_typo_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__h_scroll_v_panels_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__h_scroll_v_panels_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__h_scroll_v_panels_text_color" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__h_scroll_v_panel_width" AS ENUM('100vw', '80vw', '60vw');
  CREATE TYPE "public"."enum__h_scroll_v_panel_height" AS ENUM('100vh', '80vh', '60vh');
  CREATE TYPE "public"."enum__h_scroll_v_progress_style" AS ENUM('bar', 'dots', 'numbers');
  CREATE TYPE "public"."enum__h_scroll_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__h_scroll_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__h_scroll_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__h_scroll_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__h_scroll_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__h_scroll_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_cards_link_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_tilt_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_card_style" AS ENUM('elevated', 'flat', 'outlined', 'glass');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_image_position" AS ENUM('top', 'background', 'left');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__pages_v_blocks_tilt_card_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__split_v_left_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__split_v_left_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__split_v_right_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__split_v_right_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__split_v_left_content_type" AS ENUM('text', 'image', 'video');
  CREATE TYPE "public"."enum__split_v_left_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum__split_v_right_content_type" AS ENUM('text', 'image', 'video');
  CREATE TYPE "public"."enum__split_v_right_text_color" AS ENUM('dark', 'light');
  CREATE TYPE "public"."enum__split_v_split_direction" AS ENUM('horizontal', 'vertical', 'diagonal');
  CREATE TYPE "public"."enum__split_v_split_ratio" AS ENUM('50-50', '40-60', '60-40', '33-67', '67-33');
  CREATE TYPE "public"."enum__split_v_animation_trigger" AS ENUM('scroll', 'hover');
  CREATE TYPE "public"."enum__split_v_reveal_style" AS ENUM('slide', 'clip', 'scale', 'fade');
  CREATE TYPE "public"."enum__split_v_height" AS ENUM('100vh', '80vh', '60vh', 'auto');
  CREATE TYPE "public"."enum__split_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__split_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__split_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__split_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__split_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__split_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__vid_show_v_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__vid_show_v_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__vid_show_v_video_source" AS ENUM('upload', 'url', 'youtube', 'vimeo');
  CREATE TYPE "public"."enum__vid_show_v_play_on" AS ENUM('click', 'scroll', 'hover', 'auto');
  CREATE TYPE "public"."enum__vid_show_v_aspect_ratio" AS ENUM('16:9', '21:9', '4:3', '1:1', '9:16');
  CREATE TYPE "public"."enum__vid_show_v_max_width" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum__vid_show_v_overlay_style" AS ENUM('none', 'gradient', 'dark', 'blur');
  CREATE TYPE "public"."enum__vid_show_v_play_button_style" AS ENUM('circle', 'rounded', 'minimal', 'large');
  CREATE TYPE "public"."enum__vid_show_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__vid_show_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__vid_show_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__vid_show_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__vid_show_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__vid_show_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__compare_v_orientation" AS ENUM('horizontal', 'vertical');
  CREATE TYPE "public"."enum__compare_v_slider_style" AS ENUM('line', 'handle', 'circle', 'arrows');
  CREATE TYPE "public"."enum__compare_v_aspect_ratio" AS ENUM('16:9', '4:3', '1:1', '3:2');
  CREATE TYPE "public"."enum__compare_v_max_width" AS ENUM('full', 'large', 'medium');
  CREATE TYPE "public"."enum__compare_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__compare_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__compare_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__compare_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__compare_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__compare_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__i_slider_v_slides_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__i_slider_v_slides_cta_link_appearance" AS ENUM('default', 'outline');
  CREATE TYPE "public"."enum__i_slider_v_slides_text_color" AS ENUM('light', 'dark');
  CREATE TYPE "public"."enum__i_slider_v_transition" AS ENUM('fade', 'slide', 'zoom', 'flip', 'cube', 'parallax');
  CREATE TYPE "public"."enum__i_slider_v_aspect_ratio" AS ENUM('16:9', '21:9', '4:3', 'full');
  CREATE TYPE "public"."enum__i_slider_v_content_position" AS ENUM('center', 'bottom-left', 'bottom-center', 'bottom-right');
  CREATE TYPE "public"."enum__i_slider_v_overlay_style" AS ENUM('none', 'gradient', 'dark');
  CREATE TYPE "public"."enum__i_slider_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__i_slider_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__i_slider_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__i_slider_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__i_slider_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__i_slider_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__morph_svg_v_preset_shapes" AS ENUM('custom', 'geometric', 'blob', 'icons', 'waves');
  CREATE TYPE "public"."enum__morph_svg_v_morph_trigger" AS ENUM('scroll', 'interval', 'hover', 'click');
  CREATE TYPE "public"."enum__morph_svg_v_svg_size" AS ENUM('small', 'medium', 'large', 'xlarge', 'full');
  CREATE TYPE "public"."enum__morph_svg_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__morph_svg_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__morph_svg_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__morph_svg_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__morph_svg_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__morph_svg_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__scroll_prog_v_style" AS ENUM('bar', 'circle', 'dots', 'line', 'percentage');
  CREATE TYPE "public"."enum__scroll_prog_v_position" AS ENUM('top', 'bottom', 'left', 'right', 'floating');
  CREATE TYPE "public"."enum__scroll_prog_v_size" AS ENUM('small', 'medium', 'large');
  CREATE TYPE "public"."enum__scroll_prog_v_track_element" AS ENUM('page', 'section', 'next');
  CREATE TYPE "public"."enum__scroll_prog_v_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__scroll_prog_v_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__scroll_prog_v_anim_preset" AS ENUM('splitTextReveal', 'parallaxMultiLayer', 'staggerCascade', 'marqueeLoop', 'counterSpring', 'clipPathWipe', 'kineticScale', 'horizontalPin', 'tilt3D', 'splitReveal', 'videoScrub', 'dragCompare', 'cinematicSlide', 'morphPath', 'progressTrack');
  CREATE TYPE "public"."enum__scroll_prog_v_anim_intensity" AS ENUM('subtle', 'medium', 'dramatic');
  CREATE TYPE "public"."enum__scroll_prog_v_anim_trigger" AS ENUM('scroll', 'hover', 'click', 'load');
  CREATE TYPE "public"."enum__scroll_prog_v_anim_easing" AS ENUM('power2.out', 'power3.out', 'power4.out', 'elastic.out(1, 0.3)', 'back.out(1.7)', 'expo.out');
  CREATE TYPE "public"."enum__pages_v_blocks_featured_posts_layout" AS ENUM('hero-side', 'hero-stack', 'grid');
  CREATE TYPE "public"."enum__pages_v_blocks_featured_posts_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_featured_posts_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_post_carousel_source" AS ENUM('manual', 'recent', 'category');
  CREATE TYPE "public"."enum__pages_v_blocks_post_carousel_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_post_carousel_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_author_bio_social_links_platform" AS ENUM('twitter', 'linkedin', 'github', 'instagram', 'website');
  CREATE TYPE "public"."enum__pages_v_blocks_author_bio_layout" AS ENUM('horizontal', 'vertical', 'compact');
  CREATE TYPE "public"."enum__pages_v_blocks_author_bio_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_author_bio_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_source" AS ENUM('manual', 'category', 'featured', 'recent');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_gap" AS ENUM('sm', 'md', 'lg');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_product_grid_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_product_card_layout" AS ENUM('minimal', 'detailed', 'horizontal');
  CREATE TYPE "public"."enum__pages_v_blocks_product_card_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_product_card_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_prod_showcase_layout" AS ENUM('hero', 'split', 'gallery');
  CREATE TYPE "public"."enum__pages_v_blocks_prod_showcase_background_color" AS ENUM('transparent', 'muted', 'primary', 'secondary');
  CREATE TYPE "public"."enum__pages_v_blocks_prod_showcase_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_prod_showcase_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_cart_block_style" AS ENUM('page', 'compact', 'mini');
  CREATE TYPE "public"."enum__pages_v_blocks_cart_block_spacing_padding_top" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum__pages_v_blocks_cart_block_spacing_padding_bottom" AS ENUM('none', 'small', 'medium', 'large', 'xlarge');
  CREATE TYPE "public"."enum_products_currency" AS ENUM('EUR', 'USD', 'GBP');
  CREATE TYPE "public"."enum_products_status" AS ENUM('draft', 'active', 'archived');
  CREATE TABLE "pages_blocks_animated_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_animated_hero_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_animated_hero_buttons_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "pages_blocks_animated_hero_floating_elements" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"position_x" numeric DEFAULT 50,
  	"position_y" numeric DEFAULT 50,
  	"parallax_speed" numeric DEFAULT 0.5,
  	"size" "enum_pages_blocks_animated_hero_floating_elements_size" DEFAULT 'medium'
  );
  
  CREATE TABLE "pages_blocks_animated_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"split_text_style" "enum_pages_blocks_animated_hero_split_text_style" DEFAULT 'chars',
  	"background_type" "enum_pages_blocks_animated_hero_background_type" DEFAULT 'image',
  	"background_image_id" integer,
  	"background_video" varchar,
  	"background_color" varchar DEFAULT '#0f172a',
  	"overlay" boolean DEFAULT true,
  	"overlay_opacity" numeric DEFAULT 50,
  	"alignment" "enum_pages_blocks_animated_hero_alignment" DEFAULT 'center',
  	"height" "enum_pages_blocks_animated_hero_height" DEFAULT 'screen',
  	"text_color" "enum_pages_blocks_animated_hero_text_color" DEFAULT 'light',
  	"spacing_padding_top" "enum_pages_blocks_animated_hero_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_animated_hero_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_pages_blocks_animated_hero_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_pages_blocks_animated_hero_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_pages_blocks_animated_hero_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_pages_blocks_animated_hero_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "parallax_layers" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"depth" numeric DEFAULT 0.5,
  	"z_index" numeric DEFAULT 0,
  	"scale" numeric DEFAULT 1.1
  );
  
  CREATE TABLE "parallax" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"content_position" "enum_parallax_content_position" DEFAULT 'center',
  	"height" "enum_parallax_height" DEFAULT 'viewport',
  	"overlay" boolean DEFAULT false,
  	"overlay_opacity" numeric DEFAULT 30,
  	"spacing_padding_top" "enum_parallax_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_parallax_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_parallax_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_parallax_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_parallax_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_parallax_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "stag_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum_stag_grid_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "stag_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"columns" "enum_stag_grid_columns" DEFAULT '3',
  	"stagger_direction" "enum_stag_grid_stagger_direction" DEFAULT 'top-left',
  	"stagger_delay" numeric DEFAULT 0.08,
  	"item_animation" "enum_stag_grid_item_animation" DEFAULT 'fadeIn',
  	"hover_effect" "enum_stag_grid_hover_effect" DEFAULT 'scale',
  	"spacing_padding_top" "enum_stag_grid_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_stag_grid_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_stag_grid_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_stag_grid_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_stag_grid_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_stag_grid_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_marquee_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"highlight" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_marquee_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar
  );
  
  CREATE TABLE "pages_blocks_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content_type" "enum_pages_blocks_marquee_content_type" DEFAULT 'text',
  	"direction" "enum_pages_blocks_marquee_direction" DEFAULT 'left',
  	"speed" "enum_pages_blocks_marquee_speed" DEFAULT 'medium',
  	"pause_on_hover" boolean DEFAULT true,
  	"gap" numeric DEFAULT 48,
  	"duplicate_count" numeric DEFAULT 2,
  	"separator" varchar DEFAULT '•',
  	"text_size" "enum_pages_blocks_marquee_text_size" DEFAULT 'large',
  	"stroke_text" boolean DEFAULT false,
  	"spacing_padding_top" "enum_pages_blocks_marquee_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_marquee_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_pages_blocks_marquee_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_pages_blocks_marquee_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_pages_blocks_marquee_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_pages_blocks_marquee_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_counter_counters" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"prefix" varchar,
  	"suffix" varchar,
  	"label" varchar,
  	"description" varchar,
  	"decimals" numeric DEFAULT 0
  );
  
  CREATE TABLE "pages_blocks_counter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"layout" "enum_pages_blocks_counter_layout" DEFAULT 'row',
  	"easing" "enum_pages_blocks_counter_easing" DEFAULT 'easeOut',
  	"count_duration" numeric DEFAULT 2,
  	"stagger_start" boolean DEFAULT true,
  	"show_dividers" boolean DEFAULT false,
  	"spacing_padding_top" "enum_pages_blocks_counter_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_counter_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_pages_blocks_counter_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_pages_blocks_counter_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_pages_blocks_counter_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_pages_blocks_counter_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "img_reveal_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_img_reveal_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "img_reveal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"reveal_direction" "enum_img_reveal_reveal_direction" DEFAULT 'left',
  	"reveal_style" "enum_img_reveal_reveal_style" DEFAULT 'wipe',
  	"aspect_ratio" "enum_img_reveal_aspect_ratio" DEFAULT '16:9',
  	"max_width" "enum_img_reveal_max_width" DEFAULT 'full',
  	"caption" varchar,
  	"show_overlay" boolean DEFAULT true,
  	"overlay_color" varchar DEFAULT '#000000',
  	"scale_on_reveal" boolean DEFAULT false,
  	"spacing_padding_top" "enum_img_reveal_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_img_reveal_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_img_reveal_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_img_reveal_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_img_reveal_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_img_reveal_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "kinetic_typo_highlight_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"word" varchar
  );
  
  CREATE TABLE "kinetic_typo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style" "enum_kinetic_typo_style" DEFAULT 'scale',
  	"split_by" "enum_kinetic_typo_split_by" DEFAULT 'chars',
  	"text_size" "enum_kinetic_typo_text_size" DEFAULT 'xlarge',
  	"text_align" "enum_kinetic_typo_text_align" DEFAULT 'center',
  	"scrubbed" boolean DEFAULT false,
  	"loop" boolean DEFAULT false,
  	"stagger_delay" numeric DEFAULT 0.03,
  	"text_color" varchar,
  	"spacing_padding_top" "enum_kinetic_typo_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_kinetic_typo_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_kinetic_typo_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_kinetic_typo_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_kinetic_typo_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_kinetic_typo_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "h_scroll_panels_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_h_scroll_panels_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_h_scroll_panels_cta_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "h_scroll_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"background_color" varchar,
  	"text_color" "enum_h_scroll_panels_text_color" DEFAULT 'light'
  );
  
  CREATE TABLE "h_scroll" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"panel_width" "enum_h_scroll_panel_width" DEFAULT '100vw',
  	"panel_height" "enum_h_scroll_panel_height" DEFAULT '100vh',
  	"show_progress" boolean DEFAULT true,
  	"progress_style" "enum_h_scroll_progress_style" DEFAULT 'bar',
  	"snap" boolean DEFAULT false,
  	"show_navigation_arrows" boolean DEFAULT true,
  	"spacing_padding_top" "enum_h_scroll_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_h_scroll_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_h_scroll_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_h_scroll_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_h_scroll_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_h_scroll_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_tilt_card_cards_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_tilt_card_cards_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_tilt_card_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar
  );
  
  CREATE TABLE "pages_blocks_tilt_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"columns" "enum_pages_blocks_tilt_card_columns" DEFAULT '3',
  	"tilt_intensity" "enum_pages_blocks_tilt_card_tilt_intensity" DEFAULT 'medium',
  	"glare_effect" boolean DEFAULT true,
  	"card_style" "enum_pages_blocks_tilt_card_card_style" DEFAULT 'elevated',
  	"image_position" "enum_pages_blocks_tilt_card_image_position" DEFAULT 'top',
  	"spacing_padding_top" "enum_pages_blocks_tilt_card_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_tilt_card_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_pages_blocks_tilt_card_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_pages_blocks_tilt_card_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_pages_blocks_tilt_card_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_pages_blocks_tilt_card_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "split_left_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_split_left_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_split_left_cta_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "split_right_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_split_right_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_split_right_cta_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"left_content_type" "enum_split_left_content_type" DEFAULT 'text',
  	"left_image_id" integer,
  	"left_video_url" varchar,
  	"left_title" varchar,
  	"left_content" jsonb,
  	"left_background_color" varchar,
  	"left_text_color" "enum_split_left_text_color" DEFAULT 'dark',
  	"right_content_type" "enum_split_right_content_type" DEFAULT 'text',
  	"right_image_id" integer,
  	"right_video_url" varchar,
  	"right_title" varchar,
  	"right_content" jsonb,
  	"right_background_color" varchar,
  	"right_text_color" "enum_split_right_text_color" DEFAULT 'dark',
  	"split_direction" "enum_split_split_direction" DEFAULT 'horizontal',
  	"split_ratio" "enum_split_split_ratio" DEFAULT '50-50',
  	"animation_trigger" "enum_split_animation_trigger" DEFAULT 'scroll',
  	"reveal_style" "enum_split_reveal_style" DEFAULT 'slide',
  	"height" "enum_split_height" DEFAULT '100vh',
  	"gap" numeric DEFAULT 0,
  	"spacing_padding_top" "enum_split_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_split_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_split_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_split_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_split_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_split_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "vid_show_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_vid_show_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_vid_show_cta_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "vid_show" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"video_source" "enum_vid_show_video_source" DEFAULT 'upload',
  	"video_id" integer,
  	"video_url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"play_on" "enum_vid_show_play_on" DEFAULT 'click',
  	"show_progress" boolean DEFAULT true,
  	"loop" boolean DEFAULT false,
  	"muted" boolean DEFAULT true,
  	"show_controls" boolean DEFAULT false,
  	"aspect_ratio" "enum_vid_show_aspect_ratio" DEFAULT '16:9',
  	"max_width" "enum_vid_show_max_width" DEFAULT 'large',
  	"overlay_style" "enum_vid_show_overlay_style" DEFAULT 'gradient',
  	"play_button_style" "enum_vid_show_play_button_style" DEFAULT 'circle',
  	"spacing_padding_top" "enum_vid_show_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_vid_show_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_vid_show_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_vid_show_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_vid_show_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_vid_show_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "compare" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"before_image_id" integer,
  	"after_image_id" integer,
  	"before_label" varchar DEFAULT 'Before',
  	"after_label" varchar DEFAULT 'After',
  	"orientation" "enum_compare_orientation" DEFAULT 'horizontal',
  	"initial_position" numeric DEFAULT 50,
  	"slider_style" "enum_compare_slider_style" DEFAULT 'line',
  	"slider_color" varchar DEFAULT '#ffffff',
  	"aspect_ratio" "enum_compare_aspect_ratio" DEFAULT '16:9',
  	"max_width" "enum_compare_max_width" DEFAULT 'large',
  	"show_labels" boolean DEFAULT true,
  	"auto_animate" boolean DEFAULT false,
  	"spacing_padding_top" "enum_compare_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_compare_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_compare_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_compare_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_compare_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_compare_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "i_slider_slides_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_i_slider_slides_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_i_slider_slides_cta_link_appearance" DEFAULT 'default'
  );
  
  CREATE TABLE "i_slider_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" varchar,
  	"text_color" "enum_i_slider_slides_text_color" DEFAULT 'light'
  );
  
  CREATE TABLE "i_slider" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"transition" "enum_i_slider_transition" DEFAULT 'fade',
  	"autoplay" boolean DEFAULT true,
  	"autoplay_speed" numeric DEFAULT 5,
  	"pause_on_hover" boolean DEFAULT true,
  	"show_dots" boolean DEFAULT true,
  	"show_arrows" boolean DEFAULT true,
  	"show_progress" boolean DEFAULT false,
  	"show_slide_number" boolean DEFAULT false,
  	"enable_drag" boolean DEFAULT true,
  	"enable_keyboard" boolean DEFAULT true,
  	"aspect_ratio" "enum_i_slider_aspect_ratio" DEFAULT '16:9',
  	"content_position" "enum_i_slider_content_position" DEFAULT 'center',
  	"overlay_style" "enum_i_slider_overlay_style" DEFAULT 'gradient',
  	"spacing_padding_top" "enum_i_slider_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_i_slider_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_i_slider_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_i_slider_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_i_slider_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_i_slider_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "morph_svg_shapes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"svg_path" varchar,
  	"color" varchar DEFAULT '#3b82f6',
  	"label" varchar
  );
  
  CREATE TABLE "morph_svg" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"preset_shapes" "enum_morph_svg_preset_shapes" DEFAULT 'custom',
  	"morph_trigger" "enum_morph_svg_morph_trigger" DEFAULT 'scroll',
  	"morph_duration" numeric DEFAULT 1,
  	"interval_delay" numeric DEFAULT 3,
  	"svg_size" "enum_morph_svg_svg_size" DEFAULT 'large',
  	"view_box" varchar DEFAULT '0 0 200 200',
  	"stroke_only" boolean DEFAULT false,
  	"stroke_width" numeric DEFAULT 2,
  	"background_color" varchar,
  	"show_labels" boolean DEFAULT false,
  	"show_progress" boolean DEFAULT false,
  	"spacing_padding_top" "enum_morph_svg_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_morph_svg_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_morph_svg_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_morph_svg_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_morph_svg_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_morph_svg_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "scroll_prog_milestones" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"position" numeric,
  	"label" varchar,
  	"color" varchar
  );
  
  CREATE TABLE "scroll_prog" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_scroll_prog_style" DEFAULT 'bar',
  	"position" "enum_scroll_prog_position" DEFAULT 'top',
  	"color" varchar DEFAULT '#3b82f6',
  	"background_color" varchar DEFAULT 'rgba(0,0,0,0.1)',
  	"size" "enum_scroll_prog_size" DEFAULT 'medium',
  	"track_element" "enum_scroll_prog_track_element" DEFAULT 'page',
  	"show_on_mobile" boolean DEFAULT true,
  	"hide_when_complete" boolean DEFAULT false,
  	"animate_on_load" boolean DEFAULT true,
  	"spacing_padding_top" "enum_scroll_prog_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_scroll_prog_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum_scroll_prog_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum_scroll_prog_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum_scroll_prog_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum_scroll_prog_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_featured_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_pages_blocks_featured_posts_layout" DEFAULT 'hero-side',
  	"heading" varchar DEFAULT 'Featured Posts',
  	"show_excerpt" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_date" boolean DEFAULT true,
  	"show_category" boolean DEFAULT true,
  	"spacing_padding_top" "enum_pages_blocks_featured_posts_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_featured_posts_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_post_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_pages_blocks_post_carousel_source" DEFAULT 'recent',
  	"category_id" integer,
  	"count" numeric DEFAULT 6,
  	"heading" varchar DEFAULT 'Latest Posts',
  	"autoplay" boolean DEFAULT false,
  	"show_dots" boolean DEFAULT true,
  	"show_arrows" boolean DEFAULT true,
  	"autoplay_speed" numeric DEFAULT 5000,
  	"spacing_padding_top" "enum_pages_blocks_post_carousel_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_post_carousel_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_author_bio_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_pages_blocks_author_bio_social_links_platform",
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_author_bio" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"author_id" integer,
  	"layout" "enum_pages_blocks_author_bio_layout" DEFAULT 'horizontal',
  	"bio" varchar,
  	"show_social_links" boolean DEFAULT true,
  	"show_post_count" boolean DEFAULT false,
  	"spacing_padding_top" "enum_pages_blocks_author_bio_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_author_bio_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_pages_blocks_product_grid_source" DEFAULT 'recent',
  	"category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"columns" "enum_pages_blocks_product_grid_columns" DEFAULT '4',
  	"gap" "enum_pages_blocks_product_grid_gap" DEFAULT 'md',
  	"show_filters" boolean DEFAULT false,
  	"show_sort" boolean DEFAULT false,
  	"show_pagination" boolean DEFAULT false,
  	"spacing_padding_top" "enum_pages_blocks_product_grid_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_product_grid_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_product_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer,
  	"layout" "enum_pages_blocks_product_card_layout" DEFAULT 'detailed',
  	"show_price" boolean DEFAULT true,
  	"show_add_to_cart" boolean DEFAULT true,
  	"show_quick_view" boolean DEFAULT false,
  	"spacing_padding_top" "enum_pages_blocks_product_card_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_product_card_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_prod_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"product_id" integer,
  	"layout" "enum_pages_blocks_prod_showcase_layout" DEFAULT 'split',
  	"show_gallery" boolean DEFAULT true,
  	"show_description" boolean DEFAULT true,
  	"show_add_to_cart" boolean DEFAULT true,
  	"show_related" boolean DEFAULT false,
  	"background_color" "enum_pages_blocks_prod_showcase_background_color" DEFAULT 'transparent',
  	"spacing_padding_top" "enum_pages_blocks_prod_showcase_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_prod_showcase_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cart_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_cart_block_style" DEFAULT 'page',
  	"show_thumbnails" boolean DEFAULT true,
  	"show_quantity_controls" boolean DEFAULT true,
  	"show_subtotal" boolean DEFAULT true,
  	"empty_cart_message" varchar DEFAULT 'Your cart is empty',
  	"checkout_link" varchar DEFAULT '/checkout',
  	"spacing_padding_top" "enum_pages_blocks_cart_block_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum_pages_blocks_cart_block_spacing_padding_bottom" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_animated_hero_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_animated_hero_buttons_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_animated_hero_buttons_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_animated_hero_floating_elements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"position_x" numeric DEFAULT 50,
  	"position_y" numeric DEFAULT 50,
  	"parallax_speed" numeric DEFAULT 0.5,
  	"size" "enum__pages_v_blocks_animated_hero_floating_elements_size" DEFAULT 'medium',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_animated_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"split_text_style" "enum__pages_v_blocks_animated_hero_split_text_style" DEFAULT 'chars',
  	"background_type" "enum__pages_v_blocks_animated_hero_background_type" DEFAULT 'image',
  	"background_image_id" integer,
  	"background_video" varchar,
  	"background_color" varchar DEFAULT '#0f172a',
  	"overlay" boolean DEFAULT true,
  	"overlay_opacity" numeric DEFAULT 50,
  	"alignment" "enum__pages_v_blocks_animated_hero_alignment" DEFAULT 'center',
  	"height" "enum__pages_v_blocks_animated_hero_height" DEFAULT 'screen',
  	"text_color" "enum__pages_v_blocks_animated_hero_text_color" DEFAULT 'light',
  	"spacing_padding_top" "enum__pages_v_blocks_animated_hero_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_animated_hero_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__pages_v_blocks_animated_hero_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__pages_v_blocks_animated_hero_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__pages_v_blocks_animated_hero_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__pages_v_blocks_animated_hero_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_parallax_v_layers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"depth" numeric DEFAULT 0.5,
  	"z_index" numeric DEFAULT 0,
  	"scale" numeric DEFAULT 1.1,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_parallax_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"content_position" "enum__parallax_v_content_position" DEFAULT 'center',
  	"height" "enum__parallax_v_height" DEFAULT 'viewport',
  	"overlay" boolean DEFAULT false,
  	"overlay_opacity" numeric DEFAULT 30,
  	"spacing_padding_top" "enum__parallax_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__parallax_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__parallax_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__parallax_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__parallax_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__parallax_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_stag_grid_v_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum__stag_grid_v_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_stag_grid_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"columns" "enum__stag_grid_v_columns" DEFAULT '3',
  	"stagger_direction" "enum__stag_grid_v_stagger_direction" DEFAULT 'top-left',
  	"stagger_delay" numeric DEFAULT 0.08,
  	"item_animation" "enum__stag_grid_v_item_animation" DEFAULT 'fadeIn',
  	"hover_effect" "enum__stag_grid_v_hover_effect" DEFAULT 'scale',
  	"spacing_padding_top" "enum__stag_grid_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__stag_grid_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__stag_grid_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__stag_grid_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__stag_grid_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__stag_grid_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_marquee_text_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"highlight" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_marquee_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content_type" "enum__pages_v_blocks_marquee_content_type" DEFAULT 'text',
  	"direction" "enum__pages_v_blocks_marquee_direction" DEFAULT 'left',
  	"speed" "enum__pages_v_blocks_marquee_speed" DEFAULT 'medium',
  	"pause_on_hover" boolean DEFAULT true,
  	"gap" numeric DEFAULT 48,
  	"duplicate_count" numeric DEFAULT 2,
  	"separator" varchar DEFAULT '•',
  	"text_size" "enum__pages_v_blocks_marquee_text_size" DEFAULT 'large',
  	"stroke_text" boolean DEFAULT false,
  	"spacing_padding_top" "enum__pages_v_blocks_marquee_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_marquee_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__pages_v_blocks_marquee_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__pages_v_blocks_marquee_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__pages_v_blocks_marquee_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__pages_v_blocks_marquee_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_counter_counters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" numeric,
  	"prefix" varchar,
  	"suffix" varchar,
  	"label" varchar,
  	"description" varchar,
  	"decimals" numeric DEFAULT 0,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_counter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"layout" "enum__pages_v_blocks_counter_layout" DEFAULT 'row',
  	"easing" "enum__pages_v_blocks_counter_easing" DEFAULT 'easeOut',
  	"count_duration" numeric DEFAULT 2,
  	"stagger_start" boolean DEFAULT true,
  	"show_dividers" boolean DEFAULT false,
  	"spacing_padding_top" "enum__pages_v_blocks_counter_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_counter_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__pages_v_blocks_counter_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__pages_v_blocks_counter_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__pages_v_blocks_counter_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__pages_v_blocks_counter_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_img_reveal_v_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__img_reveal_v_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_img_reveal_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"reveal_direction" "enum__img_reveal_v_reveal_direction" DEFAULT 'left',
  	"reveal_style" "enum__img_reveal_v_reveal_style" DEFAULT 'wipe',
  	"aspect_ratio" "enum__img_reveal_v_aspect_ratio" DEFAULT '16:9',
  	"max_width" "enum__img_reveal_v_max_width" DEFAULT 'full',
  	"caption" varchar,
  	"show_overlay" boolean DEFAULT true,
  	"overlay_color" varchar DEFAULT '#000000',
  	"scale_on_reveal" boolean DEFAULT false,
  	"spacing_padding_top" "enum__img_reveal_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__img_reveal_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__img_reveal_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__img_reveal_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__img_reveal_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__img_reveal_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_kinetic_typo_v_highlight_words" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"word" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_kinetic_typo_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"style" "enum__kinetic_typo_v_style" DEFAULT 'scale',
  	"split_by" "enum__kinetic_typo_v_split_by" DEFAULT 'chars',
  	"text_size" "enum__kinetic_typo_v_text_size" DEFAULT 'xlarge',
  	"text_align" "enum__kinetic_typo_v_text_align" DEFAULT 'center',
  	"scrubbed" boolean DEFAULT false,
  	"loop" boolean DEFAULT false,
  	"stagger_delay" numeric DEFAULT 0.03,
  	"text_color" varchar,
  	"spacing_padding_top" "enum__kinetic_typo_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__kinetic_typo_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__kinetic_typo_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__kinetic_typo_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__kinetic_typo_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__kinetic_typo_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_h_scroll_v_panels_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__h_scroll_v_panels_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__h_scroll_v_panels_cta_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_h_scroll_v_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"background_color" varchar,
  	"text_color" "enum__h_scroll_v_panels_text_color" DEFAULT 'light',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_h_scroll_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"panel_width" "enum__h_scroll_v_panel_width" DEFAULT '100vw',
  	"panel_height" "enum__h_scroll_v_panel_height" DEFAULT '100vh',
  	"show_progress" boolean DEFAULT true,
  	"progress_style" "enum__h_scroll_v_progress_style" DEFAULT 'bar',
  	"snap" boolean DEFAULT false,
  	"show_navigation_arrows" boolean DEFAULT true,
  	"spacing_padding_top" "enum__h_scroll_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__h_scroll_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__h_scroll_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__h_scroll_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__h_scroll_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__h_scroll_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_tilt_card_cards_link" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_tilt_card_cards_link_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_tilt_card_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_tilt_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"columns" "enum__pages_v_blocks_tilt_card_columns" DEFAULT '3',
  	"tilt_intensity" "enum__pages_v_blocks_tilt_card_tilt_intensity" DEFAULT 'medium',
  	"glare_effect" boolean DEFAULT true,
  	"card_style" "enum__pages_v_blocks_tilt_card_card_style" DEFAULT 'elevated',
  	"image_position" "enum__pages_v_blocks_tilt_card_image_position" DEFAULT 'top',
  	"spacing_padding_top" "enum__pages_v_blocks_tilt_card_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_tilt_card_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__pages_v_blocks_tilt_card_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__pages_v_blocks_tilt_card_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__pages_v_blocks_tilt_card_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__pages_v_blocks_tilt_card_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_split_v_left_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__split_v_left_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__split_v_left_cta_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_split_v_right_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__split_v_right_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__split_v_right_cta_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_split_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"left_content_type" "enum__split_v_left_content_type" DEFAULT 'text',
  	"left_image_id" integer,
  	"left_video_url" varchar,
  	"left_title" varchar,
  	"left_content" jsonb,
  	"left_background_color" varchar,
  	"left_text_color" "enum__split_v_left_text_color" DEFAULT 'dark',
  	"right_content_type" "enum__split_v_right_content_type" DEFAULT 'text',
  	"right_image_id" integer,
  	"right_video_url" varchar,
  	"right_title" varchar,
  	"right_content" jsonb,
  	"right_background_color" varchar,
  	"right_text_color" "enum__split_v_right_text_color" DEFAULT 'dark',
  	"split_direction" "enum__split_v_split_direction" DEFAULT 'horizontal',
  	"split_ratio" "enum__split_v_split_ratio" DEFAULT '50-50',
  	"animation_trigger" "enum__split_v_animation_trigger" DEFAULT 'scroll',
  	"reveal_style" "enum__split_v_reveal_style" DEFAULT 'slide',
  	"height" "enum__split_v_height" DEFAULT '100vh',
  	"gap" numeric DEFAULT 0,
  	"spacing_padding_top" "enum__split_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__split_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__split_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__split_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__split_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__split_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_vid_show_v_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__vid_show_v_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__vid_show_v_cta_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_vid_show_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"video_source" "enum__vid_show_v_video_source" DEFAULT 'upload',
  	"video_id" integer,
  	"video_url" varchar,
  	"poster_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"play_on" "enum__vid_show_v_play_on" DEFAULT 'click',
  	"show_progress" boolean DEFAULT true,
  	"loop" boolean DEFAULT false,
  	"muted" boolean DEFAULT true,
  	"show_controls" boolean DEFAULT false,
  	"aspect_ratio" "enum__vid_show_v_aspect_ratio" DEFAULT '16:9',
  	"max_width" "enum__vid_show_v_max_width" DEFAULT 'large',
  	"overlay_style" "enum__vid_show_v_overlay_style" DEFAULT 'gradient',
  	"play_button_style" "enum__vid_show_v_play_button_style" DEFAULT 'circle',
  	"spacing_padding_top" "enum__vid_show_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__vid_show_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__vid_show_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__vid_show_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__vid_show_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__vid_show_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_compare_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"before_image_id" integer,
  	"after_image_id" integer,
  	"before_label" varchar DEFAULT 'Before',
  	"after_label" varchar DEFAULT 'After',
  	"orientation" "enum__compare_v_orientation" DEFAULT 'horizontal',
  	"initial_position" numeric DEFAULT 50,
  	"slider_style" "enum__compare_v_slider_style" DEFAULT 'line',
  	"slider_color" varchar DEFAULT '#ffffff',
  	"aspect_ratio" "enum__compare_v_aspect_ratio" DEFAULT '16:9',
  	"max_width" "enum__compare_v_max_width" DEFAULT 'large',
  	"show_labels" boolean DEFAULT true,
  	"auto_animate" boolean DEFAULT false,
  	"spacing_padding_top" "enum__compare_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__compare_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__compare_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__compare_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__compare_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__compare_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_i_slider_v_slides_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__i_slider_v_slides_cta_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__i_slider_v_slides_cta_link_appearance" DEFAULT 'default',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_i_slider_v_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" varchar,
  	"text_color" "enum__i_slider_v_slides_text_color" DEFAULT 'light',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_i_slider_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"transition" "enum__i_slider_v_transition" DEFAULT 'fade',
  	"autoplay" boolean DEFAULT true,
  	"autoplay_speed" numeric DEFAULT 5,
  	"pause_on_hover" boolean DEFAULT true,
  	"show_dots" boolean DEFAULT true,
  	"show_arrows" boolean DEFAULT true,
  	"show_progress" boolean DEFAULT false,
  	"show_slide_number" boolean DEFAULT false,
  	"enable_drag" boolean DEFAULT true,
  	"enable_keyboard" boolean DEFAULT true,
  	"aspect_ratio" "enum__i_slider_v_aspect_ratio" DEFAULT '16:9',
  	"content_position" "enum__i_slider_v_content_position" DEFAULT 'center',
  	"overlay_style" "enum__i_slider_v_overlay_style" DEFAULT 'gradient',
  	"spacing_padding_top" "enum__i_slider_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__i_slider_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__i_slider_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__i_slider_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__i_slider_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__i_slider_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_morph_svg_v_shapes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"svg_path" varchar,
  	"color" varchar DEFAULT '#3b82f6',
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_morph_svg_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"preset_shapes" "enum__morph_svg_v_preset_shapes" DEFAULT 'custom',
  	"morph_trigger" "enum__morph_svg_v_morph_trigger" DEFAULT 'scroll',
  	"morph_duration" numeric DEFAULT 1,
  	"interval_delay" numeric DEFAULT 3,
  	"svg_size" "enum__morph_svg_v_svg_size" DEFAULT 'large',
  	"view_box" varchar DEFAULT '0 0 200 200',
  	"stroke_only" boolean DEFAULT false,
  	"stroke_width" numeric DEFAULT 2,
  	"background_color" varchar,
  	"show_labels" boolean DEFAULT false,
  	"show_progress" boolean DEFAULT false,
  	"spacing_padding_top" "enum__morph_svg_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__morph_svg_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__morph_svg_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__morph_svg_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__morph_svg_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__morph_svg_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_scroll_prog_v_milestones" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"position" numeric,
  	"label" varchar,
  	"color" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_scroll_prog_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__scroll_prog_v_style" DEFAULT 'bar',
  	"position" "enum__scroll_prog_v_position" DEFAULT 'top',
  	"color" varchar DEFAULT '#3b82f6',
  	"background_color" varchar DEFAULT 'rgba(0,0,0,0.1)',
  	"size" "enum__scroll_prog_v_size" DEFAULT 'medium',
  	"track_element" "enum__scroll_prog_v_track_element" DEFAULT 'page',
  	"show_on_mobile" boolean DEFAULT true,
  	"hide_when_complete" boolean DEFAULT false,
  	"animate_on_load" boolean DEFAULT true,
  	"spacing_padding_top" "enum__scroll_prog_v_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__scroll_prog_v_spacing_padding_bottom" DEFAULT 'medium',
  	"anim_enabled" boolean DEFAULT true,
  	"anim_preset" "enum__scroll_prog_v_anim_preset" DEFAULT 'splitTextReveal',
  	"anim_intensity" "enum__scroll_prog_v_anim_intensity" DEFAULT 'medium',
  	"anim_trigger" "enum__scroll_prog_v_anim_trigger" DEFAULT 'scroll',
  	"anim_duration" numeric DEFAULT 1.2,
  	"anim_delay" numeric DEFAULT 0,
  	"anim_easing" "enum__scroll_prog_v_anim_easing" DEFAULT 'power3.out',
  	"anim_scrub" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_featured_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__pages_v_blocks_featured_posts_layout" DEFAULT 'hero-side',
  	"heading" varchar DEFAULT 'Featured Posts',
  	"show_excerpt" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_date" boolean DEFAULT true,
  	"show_category" boolean DEFAULT true,
  	"spacing_padding_top" "enum__pages_v_blocks_featured_posts_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_featured_posts_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_post_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__pages_v_blocks_post_carousel_source" DEFAULT 'recent',
  	"category_id" integer,
  	"count" numeric DEFAULT 6,
  	"heading" varchar DEFAULT 'Latest Posts',
  	"autoplay" boolean DEFAULT false,
  	"show_dots" boolean DEFAULT true,
  	"show_arrows" boolean DEFAULT true,
  	"autoplay_speed" numeric DEFAULT 5000,
  	"spacing_padding_top" "enum__pages_v_blocks_post_carousel_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_post_carousel_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_author_bio_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"platform" "enum__pages_v_blocks_author_bio_social_links_platform",
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_author_bio" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"author_id" integer,
  	"layout" "enum__pages_v_blocks_author_bio_layout" DEFAULT 'horizontal',
  	"bio" varchar,
  	"show_social_links" boolean DEFAULT true,
  	"show_post_count" boolean DEFAULT false,
  	"spacing_padding_top" "enum__pages_v_blocks_author_bio_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_author_bio_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__pages_v_blocks_product_grid_source" DEFAULT 'recent',
  	"category_id" integer,
  	"limit" numeric DEFAULT 8,
  	"columns" "enum__pages_v_blocks_product_grid_columns" DEFAULT '4',
  	"gap" "enum__pages_v_blocks_product_grid_gap" DEFAULT 'md',
  	"show_filters" boolean DEFAULT false,
  	"show_sort" boolean DEFAULT false,
  	"show_pagination" boolean DEFAULT false,
  	"spacing_padding_top" "enum__pages_v_blocks_product_grid_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_product_grid_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"product_id" integer,
  	"layout" "enum__pages_v_blocks_product_card_layout" DEFAULT 'detailed',
  	"show_price" boolean DEFAULT true,
  	"show_add_to_cart" boolean DEFAULT true,
  	"show_quick_view" boolean DEFAULT false,
  	"spacing_padding_top" "enum__pages_v_blocks_product_card_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_product_card_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_prod_showcase" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"product_id" integer,
  	"layout" "enum__pages_v_blocks_prod_showcase_layout" DEFAULT 'split',
  	"show_gallery" boolean DEFAULT true,
  	"show_description" boolean DEFAULT true,
  	"show_add_to_cart" boolean DEFAULT true,
  	"show_related" boolean DEFAULT false,
  	"background_color" "enum__pages_v_blocks_prod_showcase_background_color" DEFAULT 'transparent',
  	"spacing_padding_top" "enum__pages_v_blocks_prod_showcase_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_prod_showcase_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cart_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_cart_block_style" DEFAULT 'page',
  	"show_thumbnails" boolean DEFAULT true,
  	"show_quantity_controls" boolean DEFAULT true,
  	"show_subtotal" boolean DEFAULT true,
  	"empty_cart_message" varchar DEFAULT 'Your cart is empty',
  	"checkout_link" varchar DEFAULT '/checkout',
  	"spacing_padding_top" "enum__pages_v_blocks_cart_block_spacing_padding_top" DEFAULT 'medium',
  	"spacing_padding_bottom" "enum__pages_v_blocks_cart_block_spacing_padding_bottom" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "products_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"alt" varchar
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"short_description" varchar,
  	"description" jsonb,
  	"price" numeric NOT NULL,
  	"sale_price" numeric,
  	"currency" "enum_products_currency" DEFAULT 'EUR',
  	"sku" varchar,
  	"stock" numeric DEFAULT 0,
  	"track_inventory" boolean DEFAULT true,
  	"featured" boolean DEFAULT false,
  	"status" "enum_products_status" DEFAULT 'draft',
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"published_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"product_categories_id" integer
  );
  
  CREATE TABLE "product_categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"image_id" integer,
  	"parent_id" integer,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "pages_rels" ADD COLUMN "products_id" integer;
  ALTER TABLE "_pages_v_rels" ADD COLUMN "products_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "products_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "product_categories_id" integer;
  ALTER TABLE "pages_blocks_animated_hero_buttons" ADD CONSTRAINT "pages_blocks_animated_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_animated_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_animated_hero_floating_elements" ADD CONSTRAINT "pages_blocks_animated_hero_floating_elements_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_animated_hero_floating_elements" ADD CONSTRAINT "pages_blocks_animated_hero_floating_elements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_animated_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_animated_hero" ADD CONSTRAINT "pages_blocks_animated_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_animated_hero" ADD CONSTRAINT "pages_blocks_animated_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "parallax_layers" ADD CONSTRAINT "parallax_layers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "parallax_layers" ADD CONSTRAINT "parallax_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."parallax"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "parallax" ADD CONSTRAINT "parallax_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stag_grid_items" ADD CONSTRAINT "stag_grid_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "stag_grid_items" ADD CONSTRAINT "stag_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stag_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "stag_grid" ADD CONSTRAINT "stag_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee_text_items" ADD CONSTRAINT "pages_blocks_marquee_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_marquee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee_images" ADD CONSTRAINT "pages_blocks_marquee_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee_images" ADD CONSTRAINT "pages_blocks_marquee_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_marquee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee" ADD CONSTRAINT "pages_blocks_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_counter_counters" ADD CONSTRAINT "pages_blocks_counter_counters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_counter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_counter" ADD CONSTRAINT "pages_blocks_counter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "img_reveal_link" ADD CONSTRAINT "img_reveal_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."img_reveal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "img_reveal" ADD CONSTRAINT "img_reveal_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "img_reveal" ADD CONSTRAINT "img_reveal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kinetic_typo_highlight_words" ADD CONSTRAINT "kinetic_typo_highlight_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."kinetic_typo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "kinetic_typo" ADD CONSTRAINT "kinetic_typo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "h_scroll_panels_cta" ADD CONSTRAINT "h_scroll_panels_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."h_scroll_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "h_scroll_panels" ADD CONSTRAINT "h_scroll_panels_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "h_scroll_panels" ADD CONSTRAINT "h_scroll_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."h_scroll"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "h_scroll" ADD CONSTRAINT "h_scroll_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_tilt_card_cards_link" ADD CONSTRAINT "pages_blocks_tilt_card_cards_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_tilt_card_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_tilt_card_cards" ADD CONSTRAINT "pages_blocks_tilt_card_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_tilt_card_cards" ADD CONSTRAINT "pages_blocks_tilt_card_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_tilt_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_tilt_card" ADD CONSTRAINT "pages_blocks_tilt_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "split_left_cta" ADD CONSTRAINT "split_left_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "split_right_cta" ADD CONSTRAINT "split_right_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "split" ADD CONSTRAINT "split_left_image_id_media_id_fk" FOREIGN KEY ("left_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "split" ADD CONSTRAINT "split_right_image_id_media_id_fk" FOREIGN KEY ("right_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "split" ADD CONSTRAINT "split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vid_show_cta" ADD CONSTRAINT "vid_show_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vid_show"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vid_show" ADD CONSTRAINT "vid_show_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vid_show" ADD CONSTRAINT "vid_show_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vid_show" ADD CONSTRAINT "vid_show_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "compare" ADD CONSTRAINT "compare_before_image_id_media_id_fk" FOREIGN KEY ("before_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "compare" ADD CONSTRAINT "compare_after_image_id_media_id_fk" FOREIGN KEY ("after_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "compare" ADD CONSTRAINT "compare_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "i_slider_slides_cta" ADD CONSTRAINT "i_slider_slides_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."i_slider_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "i_slider_slides" ADD CONSTRAINT "i_slider_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "i_slider_slides" ADD CONSTRAINT "i_slider_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."i_slider"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "i_slider" ADD CONSTRAINT "i_slider_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "morph_svg_shapes" ADD CONSTRAINT "morph_svg_shapes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."morph_svg"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "morph_svg" ADD CONSTRAINT "morph_svg_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "scroll_prog_milestones" ADD CONSTRAINT "scroll_prog_milestones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."scroll_prog"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "scroll_prog" ADD CONSTRAINT "scroll_prog_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_featured_posts" ADD CONSTRAINT "pages_blocks_featured_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_post_carousel" ADD CONSTRAINT "pages_blocks_post_carousel_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_post_carousel" ADD CONSTRAINT "pages_blocks_post_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_author_bio_social_links" ADD CONSTRAINT "pages_blocks_author_bio_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_author_bio"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_author_bio" ADD CONSTRAINT "pages_blocks_author_bio_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_author_bio" ADD CONSTRAINT "pages_blocks_author_bio_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid" ADD CONSTRAINT "pages_blocks_product_grid_category_id_product_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."product_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_grid" ADD CONSTRAINT "pages_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_card" ADD CONSTRAINT "pages_blocks_product_card_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_card" ADD CONSTRAINT "pages_blocks_product_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_prod_showcase" ADD CONSTRAINT "pages_blocks_prod_showcase_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_prod_showcase" ADD CONSTRAINT "pages_blocks_prod_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cart_block" ADD CONSTRAINT "pages_blocks_cart_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_animated_hero_buttons" ADD CONSTRAINT "_pages_v_blocks_animated_hero_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_animated_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_animated_hero_floating_elements" ADD CONSTRAINT "_pages_v_blocks_animated_hero_floating_elements_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_animated_hero_floating_elements" ADD CONSTRAINT "_pages_v_blocks_animated_hero_floating_elements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_animated_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_animated_hero" ADD CONSTRAINT "_pages_v_blocks_animated_hero_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_animated_hero" ADD CONSTRAINT "_pages_v_blocks_animated_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_parallax_v_layers" ADD CONSTRAINT "_parallax_v_layers_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_parallax_v_layers" ADD CONSTRAINT "_parallax_v_layers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_parallax_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_parallax_v" ADD CONSTRAINT "_parallax_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stag_grid_v_items" ADD CONSTRAINT "_stag_grid_v_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_stag_grid_v_items" ADD CONSTRAINT "_stag_grid_v_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_stag_grid_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_stag_grid_v" ADD CONSTRAINT "_stag_grid_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee_text_items" ADD CONSTRAINT "_pages_v_blocks_marquee_text_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_marquee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee_images" ADD CONSTRAINT "_pages_v_blocks_marquee_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee_images" ADD CONSTRAINT "_pages_v_blocks_marquee_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_marquee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee" ADD CONSTRAINT "_pages_v_blocks_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_counter_counters" ADD CONSTRAINT "_pages_v_blocks_counter_counters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_counter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_counter" ADD CONSTRAINT "_pages_v_blocks_counter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_img_reveal_v_link" ADD CONSTRAINT "_img_reveal_v_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_img_reveal_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_img_reveal_v" ADD CONSTRAINT "_img_reveal_v_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_img_reveal_v" ADD CONSTRAINT "_img_reveal_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kinetic_typo_v_highlight_words" ADD CONSTRAINT "_kinetic_typo_v_highlight_words_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_kinetic_typo_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_kinetic_typo_v" ADD CONSTRAINT "_kinetic_typo_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_h_scroll_v_panels_cta" ADD CONSTRAINT "_h_scroll_v_panels_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_h_scroll_v_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_h_scroll_v_panels" ADD CONSTRAINT "_h_scroll_v_panels_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_h_scroll_v_panels" ADD CONSTRAINT "_h_scroll_v_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_h_scroll_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_h_scroll_v" ADD CONSTRAINT "_h_scroll_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tilt_card_cards_link" ADD CONSTRAINT "_pages_v_blocks_tilt_card_cards_link_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_tilt_card_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tilt_card_cards" ADD CONSTRAINT "_pages_v_blocks_tilt_card_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tilt_card_cards" ADD CONSTRAINT "_pages_v_blocks_tilt_card_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_tilt_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_tilt_card" ADD CONSTRAINT "_pages_v_blocks_tilt_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_split_v_left_cta" ADD CONSTRAINT "_split_v_left_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_split_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_split_v_right_cta" ADD CONSTRAINT "_split_v_right_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_split_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_split_v" ADD CONSTRAINT "_split_v_left_image_id_media_id_fk" FOREIGN KEY ("left_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_split_v" ADD CONSTRAINT "_split_v_right_image_id_media_id_fk" FOREIGN KEY ("right_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_split_v" ADD CONSTRAINT "_split_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vid_show_v_cta" ADD CONSTRAINT "_vid_show_v_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_vid_show_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vid_show_v" ADD CONSTRAINT "_vid_show_v_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vid_show_v" ADD CONSTRAINT "_vid_show_v_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vid_show_v" ADD CONSTRAINT "_vid_show_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_compare_v" ADD CONSTRAINT "_compare_v_before_image_id_media_id_fk" FOREIGN KEY ("before_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_compare_v" ADD CONSTRAINT "_compare_v_after_image_id_media_id_fk" FOREIGN KEY ("after_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_compare_v" ADD CONSTRAINT "_compare_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_i_slider_v_slides_cta" ADD CONSTRAINT "_i_slider_v_slides_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_i_slider_v_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_i_slider_v_slides" ADD CONSTRAINT "_i_slider_v_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_i_slider_v_slides" ADD CONSTRAINT "_i_slider_v_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_i_slider_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_i_slider_v" ADD CONSTRAINT "_i_slider_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_morph_svg_v_shapes" ADD CONSTRAINT "_morph_svg_v_shapes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_morph_svg_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_morph_svg_v" ADD CONSTRAINT "_morph_svg_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_scroll_prog_v_milestones" ADD CONSTRAINT "_scroll_prog_v_milestones_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_scroll_prog_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_scroll_prog_v" ADD CONSTRAINT "_scroll_prog_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_featured_posts" ADD CONSTRAINT "_pages_v_blocks_featured_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_post_carousel" ADD CONSTRAINT "_pages_v_blocks_post_carousel_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_post_carousel" ADD CONSTRAINT "_pages_v_blocks_post_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_author_bio_social_links" ADD CONSTRAINT "_pages_v_blocks_author_bio_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_author_bio"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_author_bio" ADD CONSTRAINT "_pages_v_blocks_author_bio_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_author_bio" ADD CONSTRAINT "_pages_v_blocks_author_bio_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid" ADD CONSTRAINT "_pages_v_blocks_product_grid_category_id_product_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."product_categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_grid" ADD CONSTRAINT "_pages_v_blocks_product_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_card" ADD CONSTRAINT "_pages_v_blocks_product_card_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_card" ADD CONSTRAINT "_pages_v_blocks_product_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_prod_showcase" ADD CONSTRAINT "_pages_v_blocks_prod_showcase_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_prod_showcase" ADD CONSTRAINT "_pages_v_blocks_prod_showcase_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cart_block" ADD CONSTRAINT "_pages_v_blocks_cart_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_images" ADD CONSTRAINT "products_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_images" ADD CONSTRAINT "products_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "products_rels" ADD CONSTRAINT "products_rels_product_categories_fk" FOREIGN KEY ("product_categories_id") REFERENCES "public"."product_categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "product_categories" ADD CONSTRAINT "product_categories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "product_categories" ADD CONSTRAINT "product_categories_parent_id_product_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."product_categories"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_animated_hero_buttons_order_idx" ON "pages_blocks_animated_hero_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_animated_hero_buttons_parent_id_idx" ON "pages_blocks_animated_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_animated_hero_floating_elements_order_idx" ON "pages_blocks_animated_hero_floating_elements" USING btree ("_order");
  CREATE INDEX "pages_blocks_animated_hero_floating_elements_parent_id_idx" ON "pages_blocks_animated_hero_floating_elements" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_animated_hero_floating_elements_image_idx" ON "pages_blocks_animated_hero_floating_elements" USING btree ("image_id");
  CREATE INDEX "pages_blocks_animated_hero_order_idx" ON "pages_blocks_animated_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_animated_hero_parent_id_idx" ON "pages_blocks_animated_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_animated_hero_path_idx" ON "pages_blocks_animated_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_animated_hero_background_image_idx" ON "pages_blocks_animated_hero" USING btree ("background_image_id");
  CREATE INDEX "parallax_layers_order_idx" ON "parallax_layers" USING btree ("_order");
  CREATE INDEX "parallax_layers_parent_id_idx" ON "parallax_layers" USING btree ("_parent_id");
  CREATE INDEX "parallax_layers_image_idx" ON "parallax_layers" USING btree ("image_id");
  CREATE INDEX "parallax_order_idx" ON "parallax" USING btree ("_order");
  CREATE INDEX "parallax_parent_id_idx" ON "parallax" USING btree ("_parent_id");
  CREATE INDEX "parallax_path_idx" ON "parallax" USING btree ("_path");
  CREATE INDEX "stag_grid_items_order_idx" ON "stag_grid_items" USING btree ("_order");
  CREATE INDEX "stag_grid_items_parent_id_idx" ON "stag_grid_items" USING btree ("_parent_id");
  CREATE INDEX "stag_grid_items_image_idx" ON "stag_grid_items" USING btree ("image_id");
  CREATE INDEX "stag_grid_order_idx" ON "stag_grid" USING btree ("_order");
  CREATE INDEX "stag_grid_parent_id_idx" ON "stag_grid" USING btree ("_parent_id");
  CREATE INDEX "stag_grid_path_idx" ON "stag_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_marquee_text_items_order_idx" ON "pages_blocks_marquee_text_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_marquee_text_items_parent_id_idx" ON "pages_blocks_marquee_text_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_marquee_images_order_idx" ON "pages_blocks_marquee_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_marquee_images_parent_id_idx" ON "pages_blocks_marquee_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_marquee_images_image_idx" ON "pages_blocks_marquee_images" USING btree ("image_id");
  CREATE INDEX "pages_blocks_marquee_order_idx" ON "pages_blocks_marquee" USING btree ("_order");
  CREATE INDEX "pages_blocks_marquee_parent_id_idx" ON "pages_blocks_marquee" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_marquee_path_idx" ON "pages_blocks_marquee" USING btree ("_path");
  CREATE INDEX "pages_blocks_counter_counters_order_idx" ON "pages_blocks_counter_counters" USING btree ("_order");
  CREATE INDEX "pages_blocks_counter_counters_parent_id_idx" ON "pages_blocks_counter_counters" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_counter_order_idx" ON "pages_blocks_counter" USING btree ("_order");
  CREATE INDEX "pages_blocks_counter_parent_id_idx" ON "pages_blocks_counter" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_counter_path_idx" ON "pages_blocks_counter" USING btree ("_path");
  CREATE INDEX "img_reveal_link_order_idx" ON "img_reveal_link" USING btree ("_order");
  CREATE INDEX "img_reveal_link_parent_id_idx" ON "img_reveal_link" USING btree ("_parent_id");
  CREATE INDEX "img_reveal_order_idx" ON "img_reveal" USING btree ("_order");
  CREATE INDEX "img_reveal_parent_id_idx" ON "img_reveal" USING btree ("_parent_id");
  CREATE INDEX "img_reveal_path_idx" ON "img_reveal" USING btree ("_path");
  CREATE INDEX "img_reveal_image_idx" ON "img_reveal" USING btree ("image_id");
  CREATE INDEX "kinetic_typo_highlight_words_order_idx" ON "kinetic_typo_highlight_words" USING btree ("_order");
  CREATE INDEX "kinetic_typo_highlight_words_parent_id_idx" ON "kinetic_typo_highlight_words" USING btree ("_parent_id");
  CREATE INDEX "kinetic_typo_order_idx" ON "kinetic_typo" USING btree ("_order");
  CREATE INDEX "kinetic_typo_parent_id_idx" ON "kinetic_typo" USING btree ("_parent_id");
  CREATE INDEX "kinetic_typo_path_idx" ON "kinetic_typo" USING btree ("_path");
  CREATE INDEX "h_scroll_panels_cta_order_idx" ON "h_scroll_panels_cta" USING btree ("_order");
  CREATE INDEX "h_scroll_panels_cta_parent_id_idx" ON "h_scroll_panels_cta" USING btree ("_parent_id");
  CREATE INDEX "h_scroll_panels_order_idx" ON "h_scroll_panels" USING btree ("_order");
  CREATE INDEX "h_scroll_panels_parent_id_idx" ON "h_scroll_panels" USING btree ("_parent_id");
  CREATE INDEX "h_scroll_panels_image_idx" ON "h_scroll_panels" USING btree ("image_id");
  CREATE INDEX "h_scroll_order_idx" ON "h_scroll" USING btree ("_order");
  CREATE INDEX "h_scroll_parent_id_idx" ON "h_scroll" USING btree ("_parent_id");
  CREATE INDEX "h_scroll_path_idx" ON "h_scroll" USING btree ("_path");
  CREATE INDEX "pages_blocks_tilt_card_cards_link_order_idx" ON "pages_blocks_tilt_card_cards_link" USING btree ("_order");
  CREATE INDEX "pages_blocks_tilt_card_cards_link_parent_id_idx" ON "pages_blocks_tilt_card_cards_link" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tilt_card_cards_order_idx" ON "pages_blocks_tilt_card_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_tilt_card_cards_parent_id_idx" ON "pages_blocks_tilt_card_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tilt_card_cards_image_idx" ON "pages_blocks_tilt_card_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_tilt_card_order_idx" ON "pages_blocks_tilt_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_tilt_card_parent_id_idx" ON "pages_blocks_tilt_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_tilt_card_path_idx" ON "pages_blocks_tilt_card" USING btree ("_path");
  CREATE INDEX "split_left_cta_order_idx" ON "split_left_cta" USING btree ("_order");
  CREATE INDEX "split_left_cta_parent_id_idx" ON "split_left_cta" USING btree ("_parent_id");
  CREATE INDEX "split_right_cta_order_idx" ON "split_right_cta" USING btree ("_order");
  CREATE INDEX "split_right_cta_parent_id_idx" ON "split_right_cta" USING btree ("_parent_id");
  CREATE INDEX "split_order_idx" ON "split" USING btree ("_order");
  CREATE INDEX "split_parent_id_idx" ON "split" USING btree ("_parent_id");
  CREATE INDEX "split_path_idx" ON "split" USING btree ("_path");
  CREATE INDEX "split_left_left_image_idx" ON "split" USING btree ("left_image_id");
  CREATE INDEX "split_right_right_image_idx" ON "split" USING btree ("right_image_id");
  CREATE INDEX "vid_show_cta_order_idx" ON "vid_show_cta" USING btree ("_order");
  CREATE INDEX "vid_show_cta_parent_id_idx" ON "vid_show_cta" USING btree ("_parent_id");
  CREATE INDEX "vid_show_order_idx" ON "vid_show" USING btree ("_order");
  CREATE INDEX "vid_show_parent_id_idx" ON "vid_show" USING btree ("_parent_id");
  CREATE INDEX "vid_show_path_idx" ON "vid_show" USING btree ("_path");
  CREATE INDEX "vid_show_video_idx" ON "vid_show" USING btree ("video_id");
  CREATE INDEX "vid_show_poster_idx" ON "vid_show" USING btree ("poster_id");
  CREATE INDEX "compare_order_idx" ON "compare" USING btree ("_order");
  CREATE INDEX "compare_parent_id_idx" ON "compare" USING btree ("_parent_id");
  CREATE INDEX "compare_path_idx" ON "compare" USING btree ("_path");
  CREATE INDEX "compare_before_image_idx" ON "compare" USING btree ("before_image_id");
  CREATE INDEX "compare_after_image_idx" ON "compare" USING btree ("after_image_id");
  CREATE INDEX "i_slider_slides_cta_order_idx" ON "i_slider_slides_cta" USING btree ("_order");
  CREATE INDEX "i_slider_slides_cta_parent_id_idx" ON "i_slider_slides_cta" USING btree ("_parent_id");
  CREATE INDEX "i_slider_slides_order_idx" ON "i_slider_slides" USING btree ("_order");
  CREATE INDEX "i_slider_slides_parent_id_idx" ON "i_slider_slides" USING btree ("_parent_id");
  CREATE INDEX "i_slider_slides_image_idx" ON "i_slider_slides" USING btree ("image_id");
  CREATE INDEX "i_slider_order_idx" ON "i_slider" USING btree ("_order");
  CREATE INDEX "i_slider_parent_id_idx" ON "i_slider" USING btree ("_parent_id");
  CREATE INDEX "i_slider_path_idx" ON "i_slider" USING btree ("_path");
  CREATE INDEX "morph_svg_shapes_order_idx" ON "morph_svg_shapes" USING btree ("_order");
  CREATE INDEX "morph_svg_shapes_parent_id_idx" ON "morph_svg_shapes" USING btree ("_parent_id");
  CREATE INDEX "morph_svg_order_idx" ON "morph_svg" USING btree ("_order");
  CREATE INDEX "morph_svg_parent_id_idx" ON "morph_svg" USING btree ("_parent_id");
  CREATE INDEX "morph_svg_path_idx" ON "morph_svg" USING btree ("_path");
  CREATE INDEX "scroll_prog_milestones_order_idx" ON "scroll_prog_milestones" USING btree ("_order");
  CREATE INDEX "scroll_prog_milestones_parent_id_idx" ON "scroll_prog_milestones" USING btree ("_parent_id");
  CREATE INDEX "scroll_prog_order_idx" ON "scroll_prog" USING btree ("_order");
  CREATE INDEX "scroll_prog_parent_id_idx" ON "scroll_prog" USING btree ("_parent_id");
  CREATE INDEX "scroll_prog_path_idx" ON "scroll_prog" USING btree ("_path");
  CREATE INDEX "pages_blocks_featured_posts_order_idx" ON "pages_blocks_featured_posts" USING btree ("_order");
  CREATE INDEX "pages_blocks_featured_posts_parent_id_idx" ON "pages_blocks_featured_posts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_featured_posts_path_idx" ON "pages_blocks_featured_posts" USING btree ("_path");
  CREATE INDEX "pages_blocks_post_carousel_order_idx" ON "pages_blocks_post_carousel" USING btree ("_order");
  CREATE INDEX "pages_blocks_post_carousel_parent_id_idx" ON "pages_blocks_post_carousel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_post_carousel_path_idx" ON "pages_blocks_post_carousel" USING btree ("_path");
  CREATE INDEX "pages_blocks_post_carousel_category_idx" ON "pages_blocks_post_carousel" USING btree ("category_id");
  CREATE INDEX "pages_blocks_author_bio_social_links_order_idx" ON "pages_blocks_author_bio_social_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_author_bio_social_links_parent_id_idx" ON "pages_blocks_author_bio_social_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_author_bio_order_idx" ON "pages_blocks_author_bio" USING btree ("_order");
  CREATE INDEX "pages_blocks_author_bio_parent_id_idx" ON "pages_blocks_author_bio" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_author_bio_path_idx" ON "pages_blocks_author_bio" USING btree ("_path");
  CREATE INDEX "pages_blocks_author_bio_author_idx" ON "pages_blocks_author_bio" USING btree ("author_id");
  CREATE INDEX "pages_blocks_product_grid_order_idx" ON "pages_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_grid_parent_id_idx" ON "pages_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_grid_path_idx" ON "pages_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_grid_category_idx" ON "pages_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "pages_blocks_product_card_order_idx" ON "pages_blocks_product_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_card_parent_id_idx" ON "pages_blocks_product_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_card_path_idx" ON "pages_blocks_product_card" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_card_product_idx" ON "pages_blocks_product_card" USING btree ("product_id");
  CREATE INDEX "pages_blocks_prod_showcase_order_idx" ON "pages_blocks_prod_showcase" USING btree ("_order");
  CREATE INDEX "pages_blocks_prod_showcase_parent_id_idx" ON "pages_blocks_prod_showcase" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_prod_showcase_path_idx" ON "pages_blocks_prod_showcase" USING btree ("_path");
  CREATE INDEX "pages_blocks_prod_showcase_product_idx" ON "pages_blocks_prod_showcase" USING btree ("product_id");
  CREATE INDEX "pages_blocks_cart_block_order_idx" ON "pages_blocks_cart_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_cart_block_parent_id_idx" ON "pages_blocks_cart_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cart_block_path_idx" ON "pages_blocks_cart_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_animated_hero_buttons_order_idx" ON "_pages_v_blocks_animated_hero_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_animated_hero_buttons_parent_id_idx" ON "_pages_v_blocks_animated_hero_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_animated_hero_floating_elements_order_idx" ON "_pages_v_blocks_animated_hero_floating_elements" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_animated_hero_floating_elements_parent_id_idx" ON "_pages_v_blocks_animated_hero_floating_elements" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_animated_hero_floating_elements_image_idx" ON "_pages_v_blocks_animated_hero_floating_elements" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_animated_hero_order_idx" ON "_pages_v_blocks_animated_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_animated_hero_parent_id_idx" ON "_pages_v_blocks_animated_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_animated_hero_path_idx" ON "_pages_v_blocks_animated_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_animated_hero_background_image_idx" ON "_pages_v_blocks_animated_hero" USING btree ("background_image_id");
  CREATE INDEX "_parallax_v_layers_order_idx" ON "_parallax_v_layers" USING btree ("_order");
  CREATE INDEX "_parallax_v_layers_parent_id_idx" ON "_parallax_v_layers" USING btree ("_parent_id");
  CREATE INDEX "_parallax_v_layers_image_idx" ON "_parallax_v_layers" USING btree ("image_id");
  CREATE INDEX "_parallax_v_order_idx" ON "_parallax_v" USING btree ("_order");
  CREATE INDEX "_parallax_v_parent_id_idx" ON "_parallax_v" USING btree ("_parent_id");
  CREATE INDEX "_parallax_v_path_idx" ON "_parallax_v" USING btree ("_path");
  CREATE INDEX "_stag_grid_v_items_order_idx" ON "_stag_grid_v_items" USING btree ("_order");
  CREATE INDEX "_stag_grid_v_items_parent_id_idx" ON "_stag_grid_v_items" USING btree ("_parent_id");
  CREATE INDEX "_stag_grid_v_items_image_idx" ON "_stag_grid_v_items" USING btree ("image_id");
  CREATE INDEX "_stag_grid_v_order_idx" ON "_stag_grid_v" USING btree ("_order");
  CREATE INDEX "_stag_grid_v_parent_id_idx" ON "_stag_grid_v" USING btree ("_parent_id");
  CREATE INDEX "_stag_grid_v_path_idx" ON "_stag_grid_v" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_marquee_text_items_order_idx" ON "_pages_v_blocks_marquee_text_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_marquee_text_items_parent_id_idx" ON "_pages_v_blocks_marquee_text_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_marquee_images_order_idx" ON "_pages_v_blocks_marquee_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_marquee_images_parent_id_idx" ON "_pages_v_blocks_marquee_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_marquee_images_image_idx" ON "_pages_v_blocks_marquee_images" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_marquee_order_idx" ON "_pages_v_blocks_marquee" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_marquee_parent_id_idx" ON "_pages_v_blocks_marquee" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_marquee_path_idx" ON "_pages_v_blocks_marquee" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_counter_counters_order_idx" ON "_pages_v_blocks_counter_counters" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_counter_counters_parent_id_idx" ON "_pages_v_blocks_counter_counters" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_counter_order_idx" ON "_pages_v_blocks_counter" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_counter_parent_id_idx" ON "_pages_v_blocks_counter" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_counter_path_idx" ON "_pages_v_blocks_counter" USING btree ("_path");
  CREATE INDEX "_img_reveal_v_link_order_idx" ON "_img_reveal_v_link" USING btree ("_order");
  CREATE INDEX "_img_reveal_v_link_parent_id_idx" ON "_img_reveal_v_link" USING btree ("_parent_id");
  CREATE INDEX "_img_reveal_v_order_idx" ON "_img_reveal_v" USING btree ("_order");
  CREATE INDEX "_img_reveal_v_parent_id_idx" ON "_img_reveal_v" USING btree ("_parent_id");
  CREATE INDEX "_img_reveal_v_path_idx" ON "_img_reveal_v" USING btree ("_path");
  CREATE INDEX "_img_reveal_v_image_idx" ON "_img_reveal_v" USING btree ("image_id");
  CREATE INDEX "_kinetic_typo_v_highlight_words_order_idx" ON "_kinetic_typo_v_highlight_words" USING btree ("_order");
  CREATE INDEX "_kinetic_typo_v_highlight_words_parent_id_idx" ON "_kinetic_typo_v_highlight_words" USING btree ("_parent_id");
  CREATE INDEX "_kinetic_typo_v_order_idx" ON "_kinetic_typo_v" USING btree ("_order");
  CREATE INDEX "_kinetic_typo_v_parent_id_idx" ON "_kinetic_typo_v" USING btree ("_parent_id");
  CREATE INDEX "_kinetic_typo_v_path_idx" ON "_kinetic_typo_v" USING btree ("_path");
  CREATE INDEX "_h_scroll_v_panels_cta_order_idx" ON "_h_scroll_v_panels_cta" USING btree ("_order");
  CREATE INDEX "_h_scroll_v_panels_cta_parent_id_idx" ON "_h_scroll_v_panels_cta" USING btree ("_parent_id");
  CREATE INDEX "_h_scroll_v_panels_order_idx" ON "_h_scroll_v_panels" USING btree ("_order");
  CREATE INDEX "_h_scroll_v_panels_parent_id_idx" ON "_h_scroll_v_panels" USING btree ("_parent_id");
  CREATE INDEX "_h_scroll_v_panels_image_idx" ON "_h_scroll_v_panels" USING btree ("image_id");
  CREATE INDEX "_h_scroll_v_order_idx" ON "_h_scroll_v" USING btree ("_order");
  CREATE INDEX "_h_scroll_v_parent_id_idx" ON "_h_scroll_v" USING btree ("_parent_id");
  CREATE INDEX "_h_scroll_v_path_idx" ON "_h_scroll_v" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_tilt_card_cards_link_order_idx" ON "_pages_v_blocks_tilt_card_cards_link" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tilt_card_cards_link_parent_id_idx" ON "_pages_v_blocks_tilt_card_cards_link" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tilt_card_cards_order_idx" ON "_pages_v_blocks_tilt_card_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tilt_card_cards_parent_id_idx" ON "_pages_v_blocks_tilt_card_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tilt_card_cards_image_idx" ON "_pages_v_blocks_tilt_card_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_tilt_card_order_idx" ON "_pages_v_blocks_tilt_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_tilt_card_parent_id_idx" ON "_pages_v_blocks_tilt_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_tilt_card_path_idx" ON "_pages_v_blocks_tilt_card" USING btree ("_path");
  CREATE INDEX "_split_v_left_cta_order_idx" ON "_split_v_left_cta" USING btree ("_order");
  CREATE INDEX "_split_v_left_cta_parent_id_idx" ON "_split_v_left_cta" USING btree ("_parent_id");
  CREATE INDEX "_split_v_right_cta_order_idx" ON "_split_v_right_cta" USING btree ("_order");
  CREATE INDEX "_split_v_right_cta_parent_id_idx" ON "_split_v_right_cta" USING btree ("_parent_id");
  CREATE INDEX "_split_v_order_idx" ON "_split_v" USING btree ("_order");
  CREATE INDEX "_split_v_parent_id_idx" ON "_split_v" USING btree ("_parent_id");
  CREATE INDEX "_split_v_path_idx" ON "_split_v" USING btree ("_path");
  CREATE INDEX "_split_v_left_left_image_idx" ON "_split_v" USING btree ("left_image_id");
  CREATE INDEX "_split_v_right_right_image_idx" ON "_split_v" USING btree ("right_image_id");
  CREATE INDEX "_vid_show_v_cta_order_idx" ON "_vid_show_v_cta" USING btree ("_order");
  CREATE INDEX "_vid_show_v_cta_parent_id_idx" ON "_vid_show_v_cta" USING btree ("_parent_id");
  CREATE INDEX "_vid_show_v_order_idx" ON "_vid_show_v" USING btree ("_order");
  CREATE INDEX "_vid_show_v_parent_id_idx" ON "_vid_show_v" USING btree ("_parent_id");
  CREATE INDEX "_vid_show_v_path_idx" ON "_vid_show_v" USING btree ("_path");
  CREATE INDEX "_vid_show_v_video_idx" ON "_vid_show_v" USING btree ("video_id");
  CREATE INDEX "_vid_show_v_poster_idx" ON "_vid_show_v" USING btree ("poster_id");
  CREATE INDEX "_compare_v_order_idx" ON "_compare_v" USING btree ("_order");
  CREATE INDEX "_compare_v_parent_id_idx" ON "_compare_v" USING btree ("_parent_id");
  CREATE INDEX "_compare_v_path_idx" ON "_compare_v" USING btree ("_path");
  CREATE INDEX "_compare_v_before_image_idx" ON "_compare_v" USING btree ("before_image_id");
  CREATE INDEX "_compare_v_after_image_idx" ON "_compare_v" USING btree ("after_image_id");
  CREATE INDEX "_i_slider_v_slides_cta_order_idx" ON "_i_slider_v_slides_cta" USING btree ("_order");
  CREATE INDEX "_i_slider_v_slides_cta_parent_id_idx" ON "_i_slider_v_slides_cta" USING btree ("_parent_id");
  CREATE INDEX "_i_slider_v_slides_order_idx" ON "_i_slider_v_slides" USING btree ("_order");
  CREATE INDEX "_i_slider_v_slides_parent_id_idx" ON "_i_slider_v_slides" USING btree ("_parent_id");
  CREATE INDEX "_i_slider_v_slides_image_idx" ON "_i_slider_v_slides" USING btree ("image_id");
  CREATE INDEX "_i_slider_v_order_idx" ON "_i_slider_v" USING btree ("_order");
  CREATE INDEX "_i_slider_v_parent_id_idx" ON "_i_slider_v" USING btree ("_parent_id");
  CREATE INDEX "_i_slider_v_path_idx" ON "_i_slider_v" USING btree ("_path");
  CREATE INDEX "_morph_svg_v_shapes_order_idx" ON "_morph_svg_v_shapes" USING btree ("_order");
  CREATE INDEX "_morph_svg_v_shapes_parent_id_idx" ON "_morph_svg_v_shapes" USING btree ("_parent_id");
  CREATE INDEX "_morph_svg_v_order_idx" ON "_morph_svg_v" USING btree ("_order");
  CREATE INDEX "_morph_svg_v_parent_id_idx" ON "_morph_svg_v" USING btree ("_parent_id");
  CREATE INDEX "_morph_svg_v_path_idx" ON "_morph_svg_v" USING btree ("_path");
  CREATE INDEX "_scroll_prog_v_milestones_order_idx" ON "_scroll_prog_v_milestones" USING btree ("_order");
  CREATE INDEX "_scroll_prog_v_milestones_parent_id_idx" ON "_scroll_prog_v_milestones" USING btree ("_parent_id");
  CREATE INDEX "_scroll_prog_v_order_idx" ON "_scroll_prog_v" USING btree ("_order");
  CREATE INDEX "_scroll_prog_v_parent_id_idx" ON "_scroll_prog_v" USING btree ("_parent_id");
  CREATE INDEX "_scroll_prog_v_path_idx" ON "_scroll_prog_v" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_featured_posts_order_idx" ON "_pages_v_blocks_featured_posts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_featured_posts_parent_id_idx" ON "_pages_v_blocks_featured_posts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_featured_posts_path_idx" ON "_pages_v_blocks_featured_posts" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_post_carousel_order_idx" ON "_pages_v_blocks_post_carousel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_post_carousel_parent_id_idx" ON "_pages_v_blocks_post_carousel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_post_carousel_path_idx" ON "_pages_v_blocks_post_carousel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_post_carousel_category_idx" ON "_pages_v_blocks_post_carousel" USING btree ("category_id");
  CREATE INDEX "_pages_v_blocks_author_bio_social_links_order_idx" ON "_pages_v_blocks_author_bio_social_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_author_bio_social_links_parent_id_idx" ON "_pages_v_blocks_author_bio_social_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_author_bio_order_idx" ON "_pages_v_blocks_author_bio" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_author_bio_parent_id_idx" ON "_pages_v_blocks_author_bio" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_author_bio_path_idx" ON "_pages_v_blocks_author_bio" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_author_bio_author_idx" ON "_pages_v_blocks_author_bio" USING btree ("author_id");
  CREATE INDEX "_pages_v_blocks_product_grid_order_idx" ON "_pages_v_blocks_product_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_grid_parent_id_idx" ON "_pages_v_blocks_product_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_grid_path_idx" ON "_pages_v_blocks_product_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_product_grid_category_idx" ON "_pages_v_blocks_product_grid" USING btree ("category_id");
  CREATE INDEX "_pages_v_blocks_product_card_order_idx" ON "_pages_v_blocks_product_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_card_parent_id_idx" ON "_pages_v_blocks_product_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_card_path_idx" ON "_pages_v_blocks_product_card" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_product_card_product_idx" ON "_pages_v_blocks_product_card" USING btree ("product_id");
  CREATE INDEX "_pages_v_blocks_prod_showcase_order_idx" ON "_pages_v_blocks_prod_showcase" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_prod_showcase_parent_id_idx" ON "_pages_v_blocks_prod_showcase" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_prod_showcase_path_idx" ON "_pages_v_blocks_prod_showcase" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_prod_showcase_product_idx" ON "_pages_v_blocks_prod_showcase" USING btree ("product_id");
  CREATE INDEX "_pages_v_blocks_cart_block_order_idx" ON "_pages_v_blocks_cart_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cart_block_parent_id_idx" ON "_pages_v_blocks_cart_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cart_block_path_idx" ON "_pages_v_blocks_cart_block" USING btree ("_path");
  CREATE INDEX "products_images_order_idx" ON "products_images" USING btree ("_order");
  CREATE INDEX "products_images_parent_id_idx" ON "products_images" USING btree ("_parent_id");
  CREATE INDEX "products_images_image_idx" ON "products_images" USING btree ("image_id");
  CREATE INDEX "products_meta_meta_image_idx" ON "products" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "products_rels_order_idx" ON "products_rels" USING btree ("order");
  CREATE INDEX "products_rels_parent_idx" ON "products_rels" USING btree ("parent_id");
  CREATE INDEX "products_rels_path_idx" ON "products_rels" USING btree ("path");
  CREATE INDEX "products_rels_product_categories_id_idx" ON "products_rels" USING btree ("product_categories_id");
  CREATE INDEX "product_categories_image_idx" ON "product_categories" USING btree ("image_id");
  CREATE INDEX "product_categories_parent_idx" ON "product_categories" USING btree ("parent_id");
  CREATE UNIQUE INDEX "product_categories_slug_idx" ON "product_categories" USING btree ("slug");
  CREATE INDEX "product_categories_updated_at_idx" ON "product_categories" USING btree ("updated_at");
  CREATE INDEX "product_categories_created_at_idx" ON "product_categories" USING btree ("created_at");
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_product_categories_fk" FOREIGN KEY ("product_categories_id") REFERENCES "public"."product_categories"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_rels_products_id_idx" ON "pages_rels" USING btree ("products_id");
  CREATE INDEX "_pages_v_rels_products_id_idx" ON "_pages_v_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_product_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("product_categories_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_animated_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_animated_hero_floating_elements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_animated_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "parallax_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "parallax" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "stag_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "stag_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_marquee_text_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_marquee_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_marquee" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_counter_counters" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_counter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "img_reveal_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "img_reveal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "kinetic_typo_highlight_words" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "kinetic_typo" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "h_scroll_panels_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "h_scroll_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "h_scroll" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_tilt_card_cards_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_tilt_card_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_tilt_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "split_left_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "split_right_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "vid_show_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "vid_show" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "compare" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "i_slider_slides_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "i_slider_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "i_slider" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "morph_svg_shapes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "morph_svg" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "scroll_prog_milestones" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "scroll_prog" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_featured_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_post_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_author_bio_social_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_author_bio" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_product_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_product_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_prod_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_cart_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_animated_hero_buttons" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_animated_hero_floating_elements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_animated_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_parallax_v_layers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_parallax_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_stag_grid_v_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_stag_grid_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_marquee_text_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_marquee_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_marquee" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_counter_counters" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_counter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_img_reveal_v_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_img_reveal_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_kinetic_typo_v_highlight_words" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_kinetic_typo_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_h_scroll_v_panels_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_h_scroll_v_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_h_scroll_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_tilt_card_cards_link" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_tilt_card_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_tilt_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_split_v_left_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_split_v_right_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_split_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vid_show_v_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_vid_show_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_compare_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_i_slider_v_slides_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_i_slider_v_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_i_slider_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_morph_svg_v_shapes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_morph_svg_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_scroll_prog_v_milestones" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_scroll_prog_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_featured_posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_post_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_author_bio_social_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_author_bio" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_product_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_product_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_prod_showcase" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_cart_block" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "products_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "product_categories" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_animated_hero_buttons" CASCADE;
  DROP TABLE "pages_blocks_animated_hero_floating_elements" CASCADE;
  DROP TABLE "pages_blocks_animated_hero" CASCADE;
  DROP TABLE "parallax_layers" CASCADE;
  DROP TABLE "parallax" CASCADE;
  DROP TABLE "stag_grid_items" CASCADE;
  DROP TABLE "stag_grid" CASCADE;
  DROP TABLE "pages_blocks_marquee_text_items" CASCADE;
  DROP TABLE "pages_blocks_marquee_images" CASCADE;
  DROP TABLE "pages_blocks_marquee" CASCADE;
  DROP TABLE "pages_blocks_counter_counters" CASCADE;
  DROP TABLE "pages_blocks_counter" CASCADE;
  DROP TABLE "img_reveal_link" CASCADE;
  DROP TABLE "img_reveal" CASCADE;
  DROP TABLE "kinetic_typo_highlight_words" CASCADE;
  DROP TABLE "kinetic_typo" CASCADE;
  DROP TABLE "h_scroll_panels_cta" CASCADE;
  DROP TABLE "h_scroll_panels" CASCADE;
  DROP TABLE "h_scroll" CASCADE;
  DROP TABLE "pages_blocks_tilt_card_cards_link" CASCADE;
  DROP TABLE "pages_blocks_tilt_card_cards" CASCADE;
  DROP TABLE "pages_blocks_tilt_card" CASCADE;
  DROP TABLE "split_left_cta" CASCADE;
  DROP TABLE "split_right_cta" CASCADE;
  DROP TABLE "split" CASCADE;
  DROP TABLE "vid_show_cta" CASCADE;
  DROP TABLE "vid_show" CASCADE;
  DROP TABLE "compare" CASCADE;
  DROP TABLE "i_slider_slides_cta" CASCADE;
  DROP TABLE "i_slider_slides" CASCADE;
  DROP TABLE "i_slider" CASCADE;
  DROP TABLE "morph_svg_shapes" CASCADE;
  DROP TABLE "morph_svg" CASCADE;
  DROP TABLE "scroll_prog_milestones" CASCADE;
  DROP TABLE "scroll_prog" CASCADE;
  DROP TABLE "pages_blocks_featured_posts" CASCADE;
  DROP TABLE "pages_blocks_post_carousel" CASCADE;
  DROP TABLE "pages_blocks_author_bio_social_links" CASCADE;
  DROP TABLE "pages_blocks_author_bio" CASCADE;
  DROP TABLE "pages_blocks_product_grid" CASCADE;
  DROP TABLE "pages_blocks_product_card" CASCADE;
  DROP TABLE "pages_blocks_prod_showcase" CASCADE;
  DROP TABLE "pages_blocks_cart_block" CASCADE;
  DROP TABLE "_pages_v_blocks_animated_hero_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_animated_hero_floating_elements" CASCADE;
  DROP TABLE "_pages_v_blocks_animated_hero" CASCADE;
  DROP TABLE "_parallax_v_layers" CASCADE;
  DROP TABLE "_parallax_v" CASCADE;
  DROP TABLE "_stag_grid_v_items" CASCADE;
  DROP TABLE "_stag_grid_v" CASCADE;
  DROP TABLE "_pages_v_blocks_marquee_text_items" CASCADE;
  DROP TABLE "_pages_v_blocks_marquee_images" CASCADE;
  DROP TABLE "_pages_v_blocks_marquee" CASCADE;
  DROP TABLE "_pages_v_blocks_counter_counters" CASCADE;
  DROP TABLE "_pages_v_blocks_counter" CASCADE;
  DROP TABLE "_img_reveal_v_link" CASCADE;
  DROP TABLE "_img_reveal_v" CASCADE;
  DROP TABLE "_kinetic_typo_v_highlight_words" CASCADE;
  DROP TABLE "_kinetic_typo_v" CASCADE;
  DROP TABLE "_h_scroll_v_panels_cta" CASCADE;
  DROP TABLE "_h_scroll_v_panels" CASCADE;
  DROP TABLE "_h_scroll_v" CASCADE;
  DROP TABLE "_pages_v_blocks_tilt_card_cards_link" CASCADE;
  DROP TABLE "_pages_v_blocks_tilt_card_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_tilt_card" CASCADE;
  DROP TABLE "_split_v_left_cta" CASCADE;
  DROP TABLE "_split_v_right_cta" CASCADE;
  DROP TABLE "_split_v" CASCADE;
  DROP TABLE "_vid_show_v_cta" CASCADE;
  DROP TABLE "_vid_show_v" CASCADE;
  DROP TABLE "_compare_v" CASCADE;
  DROP TABLE "_i_slider_v_slides_cta" CASCADE;
  DROP TABLE "_i_slider_v_slides" CASCADE;
  DROP TABLE "_i_slider_v" CASCADE;
  DROP TABLE "_morph_svg_v_shapes" CASCADE;
  DROP TABLE "_morph_svg_v" CASCADE;
  DROP TABLE "_scroll_prog_v_milestones" CASCADE;
  DROP TABLE "_scroll_prog_v" CASCADE;
  DROP TABLE "_pages_v_blocks_featured_posts" CASCADE;
  DROP TABLE "_pages_v_blocks_post_carousel" CASCADE;
  DROP TABLE "_pages_v_blocks_author_bio_social_links" CASCADE;
  DROP TABLE "_pages_v_blocks_author_bio" CASCADE;
  DROP TABLE "_pages_v_blocks_product_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_product_card" CASCADE;
  DROP TABLE "_pages_v_blocks_prod_showcase" CASCADE;
  DROP TABLE "_pages_v_blocks_cart_block" CASCADE;
  DROP TABLE "products_images" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "products_rels" CASCADE;
  DROP TABLE "product_categories" CASCADE;
  ALTER TABLE "pages_rels" DROP CONSTRAINT "pages_rels_products_fk";
  
  ALTER TABLE "_pages_v_rels" DROP CONSTRAINT "_pages_v_rels_products_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_products_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_product_categories_fk";
  
  DROP INDEX "pages_rels_products_id_idx";
  DROP INDEX "_pages_v_rels_products_id_idx";
  DROP INDEX "payload_locked_documents_rels_products_id_idx";
  DROP INDEX "payload_locked_documents_rels_product_categories_id_idx";
  ALTER TABLE "pages_rels" DROP COLUMN "products_id";
  ALTER TABLE "_pages_v_rels" DROP COLUMN "products_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "products_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "product_categories_id";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_buttons_link_type";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_buttons_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_floating_elements_size";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_split_text_style";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_background_type";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_alignment";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_height";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_text_color";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_anim_preset";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_anim_intensity";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_anim_trigger";
  DROP TYPE "public"."enum_pages_blocks_animated_hero_anim_easing";
  DROP TYPE "public"."enum_parallax_content_position";
  DROP TYPE "public"."enum_parallax_height";
  DROP TYPE "public"."enum_parallax_spacing_padding_top";
  DROP TYPE "public"."enum_parallax_spacing_padding_bottom";
  DROP TYPE "public"."enum_parallax_anim_preset";
  DROP TYPE "public"."enum_parallax_anim_intensity";
  DROP TYPE "public"."enum_parallax_anim_trigger";
  DROP TYPE "public"."enum_parallax_anim_easing";
  DROP TYPE "public"."enum_stag_grid_items_link_type";
  DROP TYPE "public"."enum_stag_grid_columns";
  DROP TYPE "public"."enum_stag_grid_stagger_direction";
  DROP TYPE "public"."enum_stag_grid_item_animation";
  DROP TYPE "public"."enum_stag_grid_hover_effect";
  DROP TYPE "public"."enum_stag_grid_spacing_padding_top";
  DROP TYPE "public"."enum_stag_grid_spacing_padding_bottom";
  DROP TYPE "public"."enum_stag_grid_anim_preset";
  DROP TYPE "public"."enum_stag_grid_anim_intensity";
  DROP TYPE "public"."enum_stag_grid_anim_trigger";
  DROP TYPE "public"."enum_stag_grid_anim_easing";
  DROP TYPE "public"."enum_pages_blocks_marquee_content_type";
  DROP TYPE "public"."enum_pages_blocks_marquee_direction";
  DROP TYPE "public"."enum_pages_blocks_marquee_speed";
  DROP TYPE "public"."enum_pages_blocks_marquee_text_size";
  DROP TYPE "public"."enum_pages_blocks_marquee_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_marquee_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_marquee_anim_preset";
  DROP TYPE "public"."enum_pages_blocks_marquee_anim_intensity";
  DROP TYPE "public"."enum_pages_blocks_marquee_anim_trigger";
  DROP TYPE "public"."enum_pages_blocks_marquee_anim_easing";
  DROP TYPE "public"."enum_pages_blocks_counter_layout";
  DROP TYPE "public"."enum_pages_blocks_counter_easing";
  DROP TYPE "public"."enum_pages_blocks_counter_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_counter_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_counter_anim_preset";
  DROP TYPE "public"."enum_pages_blocks_counter_anim_intensity";
  DROP TYPE "public"."enum_pages_blocks_counter_anim_trigger";
  DROP TYPE "public"."enum_pages_blocks_counter_anim_easing";
  DROP TYPE "public"."enum_img_reveal_link_link_type";
  DROP TYPE "public"."enum_img_reveal_reveal_direction";
  DROP TYPE "public"."enum_img_reveal_reveal_style";
  DROP TYPE "public"."enum_img_reveal_aspect_ratio";
  DROP TYPE "public"."enum_img_reveal_max_width";
  DROP TYPE "public"."enum_img_reveal_spacing_padding_top";
  DROP TYPE "public"."enum_img_reveal_spacing_padding_bottom";
  DROP TYPE "public"."enum_img_reveal_anim_preset";
  DROP TYPE "public"."enum_img_reveal_anim_intensity";
  DROP TYPE "public"."enum_img_reveal_anim_trigger";
  DROP TYPE "public"."enum_img_reveal_anim_easing";
  DROP TYPE "public"."enum_kinetic_typo_style";
  DROP TYPE "public"."enum_kinetic_typo_split_by";
  DROP TYPE "public"."enum_kinetic_typo_text_size";
  DROP TYPE "public"."enum_kinetic_typo_text_align";
  DROP TYPE "public"."enum_kinetic_typo_spacing_padding_top";
  DROP TYPE "public"."enum_kinetic_typo_spacing_padding_bottom";
  DROP TYPE "public"."enum_kinetic_typo_anim_preset";
  DROP TYPE "public"."enum_kinetic_typo_anim_intensity";
  DROP TYPE "public"."enum_kinetic_typo_anim_trigger";
  DROP TYPE "public"."enum_kinetic_typo_anim_easing";
  DROP TYPE "public"."enum_h_scroll_panels_cta_link_type";
  DROP TYPE "public"."enum_h_scroll_panels_cta_link_appearance";
  DROP TYPE "public"."enum_h_scroll_panels_text_color";
  DROP TYPE "public"."enum_h_scroll_panel_width";
  DROP TYPE "public"."enum_h_scroll_panel_height";
  DROP TYPE "public"."enum_h_scroll_progress_style";
  DROP TYPE "public"."enum_h_scroll_spacing_padding_top";
  DROP TYPE "public"."enum_h_scroll_spacing_padding_bottom";
  DROP TYPE "public"."enum_h_scroll_anim_preset";
  DROP TYPE "public"."enum_h_scroll_anim_intensity";
  DROP TYPE "public"."enum_h_scroll_anim_trigger";
  DROP TYPE "public"."enum_h_scroll_anim_easing";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_cards_link_link_type";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_columns";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_tilt_intensity";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_card_style";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_image_position";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_anim_preset";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_anim_intensity";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_anim_trigger";
  DROP TYPE "public"."enum_pages_blocks_tilt_card_anim_easing";
  DROP TYPE "public"."enum_split_left_cta_link_type";
  DROP TYPE "public"."enum_split_left_cta_link_appearance";
  DROP TYPE "public"."enum_split_right_cta_link_type";
  DROP TYPE "public"."enum_split_right_cta_link_appearance";
  DROP TYPE "public"."enum_split_left_content_type";
  DROP TYPE "public"."enum_split_left_text_color";
  DROP TYPE "public"."enum_split_right_content_type";
  DROP TYPE "public"."enum_split_right_text_color";
  DROP TYPE "public"."enum_split_split_direction";
  DROP TYPE "public"."enum_split_split_ratio";
  DROP TYPE "public"."enum_split_animation_trigger";
  DROP TYPE "public"."enum_split_reveal_style";
  DROP TYPE "public"."enum_split_height";
  DROP TYPE "public"."enum_split_spacing_padding_top";
  DROP TYPE "public"."enum_split_spacing_padding_bottom";
  DROP TYPE "public"."enum_split_anim_preset";
  DROP TYPE "public"."enum_split_anim_intensity";
  DROP TYPE "public"."enum_split_anim_trigger";
  DROP TYPE "public"."enum_split_anim_easing";
  DROP TYPE "public"."enum_vid_show_cta_link_type";
  DROP TYPE "public"."enum_vid_show_cta_link_appearance";
  DROP TYPE "public"."enum_vid_show_video_source";
  DROP TYPE "public"."enum_vid_show_play_on";
  DROP TYPE "public"."enum_vid_show_aspect_ratio";
  DROP TYPE "public"."enum_vid_show_max_width";
  DROP TYPE "public"."enum_vid_show_overlay_style";
  DROP TYPE "public"."enum_vid_show_play_button_style";
  DROP TYPE "public"."enum_vid_show_spacing_padding_top";
  DROP TYPE "public"."enum_vid_show_spacing_padding_bottom";
  DROP TYPE "public"."enum_vid_show_anim_preset";
  DROP TYPE "public"."enum_vid_show_anim_intensity";
  DROP TYPE "public"."enum_vid_show_anim_trigger";
  DROP TYPE "public"."enum_vid_show_anim_easing";
  DROP TYPE "public"."enum_compare_orientation";
  DROP TYPE "public"."enum_compare_slider_style";
  DROP TYPE "public"."enum_compare_aspect_ratio";
  DROP TYPE "public"."enum_compare_max_width";
  DROP TYPE "public"."enum_compare_spacing_padding_top";
  DROP TYPE "public"."enum_compare_spacing_padding_bottom";
  DROP TYPE "public"."enum_compare_anim_preset";
  DROP TYPE "public"."enum_compare_anim_intensity";
  DROP TYPE "public"."enum_compare_anim_trigger";
  DROP TYPE "public"."enum_compare_anim_easing";
  DROP TYPE "public"."enum_i_slider_slides_cta_link_type";
  DROP TYPE "public"."enum_i_slider_slides_cta_link_appearance";
  DROP TYPE "public"."enum_i_slider_slides_text_color";
  DROP TYPE "public"."enum_i_slider_transition";
  DROP TYPE "public"."enum_i_slider_aspect_ratio";
  DROP TYPE "public"."enum_i_slider_content_position";
  DROP TYPE "public"."enum_i_slider_overlay_style";
  DROP TYPE "public"."enum_i_slider_spacing_padding_top";
  DROP TYPE "public"."enum_i_slider_spacing_padding_bottom";
  DROP TYPE "public"."enum_i_slider_anim_preset";
  DROP TYPE "public"."enum_i_slider_anim_intensity";
  DROP TYPE "public"."enum_i_slider_anim_trigger";
  DROP TYPE "public"."enum_i_slider_anim_easing";
  DROP TYPE "public"."enum_morph_svg_preset_shapes";
  DROP TYPE "public"."enum_morph_svg_morph_trigger";
  DROP TYPE "public"."enum_morph_svg_svg_size";
  DROP TYPE "public"."enum_morph_svg_spacing_padding_top";
  DROP TYPE "public"."enum_morph_svg_spacing_padding_bottom";
  DROP TYPE "public"."enum_morph_svg_anim_preset";
  DROP TYPE "public"."enum_morph_svg_anim_intensity";
  DROP TYPE "public"."enum_morph_svg_anim_trigger";
  DROP TYPE "public"."enum_morph_svg_anim_easing";
  DROP TYPE "public"."enum_scroll_prog_style";
  DROP TYPE "public"."enum_scroll_prog_position";
  DROP TYPE "public"."enum_scroll_prog_size";
  DROP TYPE "public"."enum_scroll_prog_track_element";
  DROP TYPE "public"."enum_scroll_prog_spacing_padding_top";
  DROP TYPE "public"."enum_scroll_prog_spacing_padding_bottom";
  DROP TYPE "public"."enum_scroll_prog_anim_preset";
  DROP TYPE "public"."enum_scroll_prog_anim_intensity";
  DROP TYPE "public"."enum_scroll_prog_anim_trigger";
  DROP TYPE "public"."enum_scroll_prog_anim_easing";
  DROP TYPE "public"."enum_pages_blocks_featured_posts_layout";
  DROP TYPE "public"."enum_pages_blocks_featured_posts_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_featured_posts_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_post_carousel_source";
  DROP TYPE "public"."enum_pages_blocks_post_carousel_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_post_carousel_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_author_bio_social_links_platform";
  DROP TYPE "public"."enum_pages_blocks_author_bio_layout";
  DROP TYPE "public"."enum_pages_blocks_author_bio_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_author_bio_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_product_grid_source";
  DROP TYPE "public"."enum_pages_blocks_product_grid_columns";
  DROP TYPE "public"."enum_pages_blocks_product_grid_gap";
  DROP TYPE "public"."enum_pages_blocks_product_grid_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_product_grid_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_product_card_layout";
  DROP TYPE "public"."enum_pages_blocks_product_card_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_product_card_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_prod_showcase_layout";
  DROP TYPE "public"."enum_pages_blocks_prod_showcase_background_color";
  DROP TYPE "public"."enum_pages_blocks_prod_showcase_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_prod_showcase_spacing_padding_bottom";
  DROP TYPE "public"."enum_pages_blocks_cart_block_style";
  DROP TYPE "public"."enum_pages_blocks_cart_block_spacing_padding_top";
  DROP TYPE "public"."enum_pages_blocks_cart_block_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_buttons_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_buttons_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_floating_elements_size";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_split_text_style";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_background_type";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_alignment";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_height";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_text_color";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_anim_preset";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_anim_intensity";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_anim_trigger";
  DROP TYPE "public"."enum__pages_v_blocks_animated_hero_anim_easing";
  DROP TYPE "public"."enum__parallax_v_content_position";
  DROP TYPE "public"."enum__parallax_v_height";
  DROP TYPE "public"."enum__parallax_v_spacing_padding_top";
  DROP TYPE "public"."enum__parallax_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__parallax_v_anim_preset";
  DROP TYPE "public"."enum__parallax_v_anim_intensity";
  DROP TYPE "public"."enum__parallax_v_anim_trigger";
  DROP TYPE "public"."enum__parallax_v_anim_easing";
  DROP TYPE "public"."enum__stag_grid_v_items_link_type";
  DROP TYPE "public"."enum__stag_grid_v_columns";
  DROP TYPE "public"."enum__stag_grid_v_stagger_direction";
  DROP TYPE "public"."enum__stag_grid_v_item_animation";
  DROP TYPE "public"."enum__stag_grid_v_hover_effect";
  DROP TYPE "public"."enum__stag_grid_v_spacing_padding_top";
  DROP TYPE "public"."enum__stag_grid_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__stag_grid_v_anim_preset";
  DROP TYPE "public"."enum__stag_grid_v_anim_intensity";
  DROP TYPE "public"."enum__stag_grid_v_anim_trigger";
  DROP TYPE "public"."enum__stag_grid_v_anim_easing";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_content_type";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_direction";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_speed";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_text_size";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_anim_preset";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_anim_intensity";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_anim_trigger";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_anim_easing";
  DROP TYPE "public"."enum__pages_v_blocks_counter_layout";
  DROP TYPE "public"."enum__pages_v_blocks_counter_easing";
  DROP TYPE "public"."enum__pages_v_blocks_counter_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_counter_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_counter_anim_preset";
  DROP TYPE "public"."enum__pages_v_blocks_counter_anim_intensity";
  DROP TYPE "public"."enum__pages_v_blocks_counter_anim_trigger";
  DROP TYPE "public"."enum__pages_v_blocks_counter_anim_easing";
  DROP TYPE "public"."enum__img_reveal_v_link_link_type";
  DROP TYPE "public"."enum__img_reveal_v_reveal_direction";
  DROP TYPE "public"."enum__img_reveal_v_reveal_style";
  DROP TYPE "public"."enum__img_reveal_v_aspect_ratio";
  DROP TYPE "public"."enum__img_reveal_v_max_width";
  DROP TYPE "public"."enum__img_reveal_v_spacing_padding_top";
  DROP TYPE "public"."enum__img_reveal_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__img_reveal_v_anim_preset";
  DROP TYPE "public"."enum__img_reveal_v_anim_intensity";
  DROP TYPE "public"."enum__img_reveal_v_anim_trigger";
  DROP TYPE "public"."enum__img_reveal_v_anim_easing";
  DROP TYPE "public"."enum__kinetic_typo_v_style";
  DROP TYPE "public"."enum__kinetic_typo_v_split_by";
  DROP TYPE "public"."enum__kinetic_typo_v_text_size";
  DROP TYPE "public"."enum__kinetic_typo_v_text_align";
  DROP TYPE "public"."enum__kinetic_typo_v_spacing_padding_top";
  DROP TYPE "public"."enum__kinetic_typo_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__kinetic_typo_v_anim_preset";
  DROP TYPE "public"."enum__kinetic_typo_v_anim_intensity";
  DROP TYPE "public"."enum__kinetic_typo_v_anim_trigger";
  DROP TYPE "public"."enum__kinetic_typo_v_anim_easing";
  DROP TYPE "public"."enum__h_scroll_v_panels_cta_link_type";
  DROP TYPE "public"."enum__h_scroll_v_panels_cta_link_appearance";
  DROP TYPE "public"."enum__h_scroll_v_panels_text_color";
  DROP TYPE "public"."enum__h_scroll_v_panel_width";
  DROP TYPE "public"."enum__h_scroll_v_panel_height";
  DROP TYPE "public"."enum__h_scroll_v_progress_style";
  DROP TYPE "public"."enum__h_scroll_v_spacing_padding_top";
  DROP TYPE "public"."enum__h_scroll_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__h_scroll_v_anim_preset";
  DROP TYPE "public"."enum__h_scroll_v_anim_intensity";
  DROP TYPE "public"."enum__h_scroll_v_anim_trigger";
  DROP TYPE "public"."enum__h_scroll_v_anim_easing";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_cards_link_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_columns";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_tilt_intensity";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_card_style";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_image_position";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_anim_preset";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_anim_intensity";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_anim_trigger";
  DROP TYPE "public"."enum__pages_v_blocks_tilt_card_anim_easing";
  DROP TYPE "public"."enum__split_v_left_cta_link_type";
  DROP TYPE "public"."enum__split_v_left_cta_link_appearance";
  DROP TYPE "public"."enum__split_v_right_cta_link_type";
  DROP TYPE "public"."enum__split_v_right_cta_link_appearance";
  DROP TYPE "public"."enum__split_v_left_content_type";
  DROP TYPE "public"."enum__split_v_left_text_color";
  DROP TYPE "public"."enum__split_v_right_content_type";
  DROP TYPE "public"."enum__split_v_right_text_color";
  DROP TYPE "public"."enum__split_v_split_direction";
  DROP TYPE "public"."enum__split_v_split_ratio";
  DROP TYPE "public"."enum__split_v_animation_trigger";
  DROP TYPE "public"."enum__split_v_reveal_style";
  DROP TYPE "public"."enum__split_v_height";
  DROP TYPE "public"."enum__split_v_spacing_padding_top";
  DROP TYPE "public"."enum__split_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__split_v_anim_preset";
  DROP TYPE "public"."enum__split_v_anim_intensity";
  DROP TYPE "public"."enum__split_v_anim_trigger";
  DROP TYPE "public"."enum__split_v_anim_easing";
  DROP TYPE "public"."enum__vid_show_v_cta_link_type";
  DROP TYPE "public"."enum__vid_show_v_cta_link_appearance";
  DROP TYPE "public"."enum__vid_show_v_video_source";
  DROP TYPE "public"."enum__vid_show_v_play_on";
  DROP TYPE "public"."enum__vid_show_v_aspect_ratio";
  DROP TYPE "public"."enum__vid_show_v_max_width";
  DROP TYPE "public"."enum__vid_show_v_overlay_style";
  DROP TYPE "public"."enum__vid_show_v_play_button_style";
  DROP TYPE "public"."enum__vid_show_v_spacing_padding_top";
  DROP TYPE "public"."enum__vid_show_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__vid_show_v_anim_preset";
  DROP TYPE "public"."enum__vid_show_v_anim_intensity";
  DROP TYPE "public"."enum__vid_show_v_anim_trigger";
  DROP TYPE "public"."enum__vid_show_v_anim_easing";
  DROP TYPE "public"."enum__compare_v_orientation";
  DROP TYPE "public"."enum__compare_v_slider_style";
  DROP TYPE "public"."enum__compare_v_aspect_ratio";
  DROP TYPE "public"."enum__compare_v_max_width";
  DROP TYPE "public"."enum__compare_v_spacing_padding_top";
  DROP TYPE "public"."enum__compare_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__compare_v_anim_preset";
  DROP TYPE "public"."enum__compare_v_anim_intensity";
  DROP TYPE "public"."enum__compare_v_anim_trigger";
  DROP TYPE "public"."enum__compare_v_anim_easing";
  DROP TYPE "public"."enum__i_slider_v_slides_cta_link_type";
  DROP TYPE "public"."enum__i_slider_v_slides_cta_link_appearance";
  DROP TYPE "public"."enum__i_slider_v_slides_text_color";
  DROP TYPE "public"."enum__i_slider_v_transition";
  DROP TYPE "public"."enum__i_slider_v_aspect_ratio";
  DROP TYPE "public"."enum__i_slider_v_content_position";
  DROP TYPE "public"."enum__i_slider_v_overlay_style";
  DROP TYPE "public"."enum__i_slider_v_spacing_padding_top";
  DROP TYPE "public"."enum__i_slider_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__i_slider_v_anim_preset";
  DROP TYPE "public"."enum__i_slider_v_anim_intensity";
  DROP TYPE "public"."enum__i_slider_v_anim_trigger";
  DROP TYPE "public"."enum__i_slider_v_anim_easing";
  DROP TYPE "public"."enum__morph_svg_v_preset_shapes";
  DROP TYPE "public"."enum__morph_svg_v_morph_trigger";
  DROP TYPE "public"."enum__morph_svg_v_svg_size";
  DROP TYPE "public"."enum__morph_svg_v_spacing_padding_top";
  DROP TYPE "public"."enum__morph_svg_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__morph_svg_v_anim_preset";
  DROP TYPE "public"."enum__morph_svg_v_anim_intensity";
  DROP TYPE "public"."enum__morph_svg_v_anim_trigger";
  DROP TYPE "public"."enum__morph_svg_v_anim_easing";
  DROP TYPE "public"."enum__scroll_prog_v_style";
  DROP TYPE "public"."enum__scroll_prog_v_position";
  DROP TYPE "public"."enum__scroll_prog_v_size";
  DROP TYPE "public"."enum__scroll_prog_v_track_element";
  DROP TYPE "public"."enum__scroll_prog_v_spacing_padding_top";
  DROP TYPE "public"."enum__scroll_prog_v_spacing_padding_bottom";
  DROP TYPE "public"."enum__scroll_prog_v_anim_preset";
  DROP TYPE "public"."enum__scroll_prog_v_anim_intensity";
  DROP TYPE "public"."enum__scroll_prog_v_anim_trigger";
  DROP TYPE "public"."enum__scroll_prog_v_anim_easing";
  DROP TYPE "public"."enum__pages_v_blocks_featured_posts_layout";
  DROP TYPE "public"."enum__pages_v_blocks_featured_posts_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_featured_posts_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_post_carousel_source";
  DROP TYPE "public"."enum__pages_v_blocks_post_carousel_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_post_carousel_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_author_bio_social_links_platform";
  DROP TYPE "public"."enum__pages_v_blocks_author_bio_layout";
  DROP TYPE "public"."enum__pages_v_blocks_author_bio_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_author_bio_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_source";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_columns";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_gap";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_product_grid_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_product_card_layout";
  DROP TYPE "public"."enum__pages_v_blocks_product_card_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_product_card_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_prod_showcase_layout";
  DROP TYPE "public"."enum__pages_v_blocks_prod_showcase_background_color";
  DROP TYPE "public"."enum__pages_v_blocks_prod_showcase_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_prod_showcase_spacing_padding_bottom";
  DROP TYPE "public"."enum__pages_v_blocks_cart_block_style";
  DROP TYPE "public"."enum__pages_v_blocks_cart_block_spacing_padding_top";
  DROP TYPE "public"."enum__pages_v_blocks_cart_block_spacing_padding_bottom";
  DROP TYPE "public"."enum_products_currency";
  DROP TYPE "public"."enum_products_status";`)
}
