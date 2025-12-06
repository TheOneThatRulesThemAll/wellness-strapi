import type { Schema, Struct } from '@strapi/strapi';

export interface AboutusAboutUs extends Struct.ComponentSchema {
  collectionName: 'components_aboutus_about_uses';
  info: {
    description: '';
    displayName: 'Magazine images';
  };
  attributes: {
    images: Schema.Attribute.Media<'images', true> & Schema.Attribute.Required;
  };
}

export interface AboutusFirstTextImageSection extends Struct.ComponentSchema {
  collectionName: 'components_aboutus_first_text_image_sections';
  info: {
    displayName: 'First text + image section';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutusSecondTextImageSection extends Struct.ComponentSchema {
  collectionName: 'components_aboutus_second_text_image_sections';
  info: {
    description: '';
    displayName: 'Second text + image section';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String & Schema.Attribute.Required;
    buttonLink: Schema.Attribute.String;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AboutusTopSection extends Struct.ComponentSchema {
  collectionName: 'components_aboutus_top_sections';
  info: {
    description: '';
    displayName: 'Top Section';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
    header: Schema.Attribute.String & Schema.Attribute.Required;
    secondHeader: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface AdvertiseWithUsTextWithImageSection
  extends Struct.ComponentSchema {
  collectionName: 'components_advertise_with_us_text_with_image_sections';
  info: {
    displayName: 'Text with image section';
  };
  attributes: {
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface AdvertiseWithUsTopSection extends Struct.ComponentSchema {
  collectionName: 'components_advertise_with_us_top_sections';
  info: {
    displayName: 'TopSection';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
  };
}

export interface CategoryPageArticleRow extends Struct.ComponentSchema {
  collectionName: 'components_category_page_article_rows';
  info: {
    displayName: 'Article Row';
    icon: 'oneToOne';
  };
  attributes: {
    configuration: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface CategoryPageArticleSlider extends Struct.ComponentSchema {
  collectionName: 'components_category_page_article_sliders';
  info: {
    displayName: 'ArticleSlider';
    icon: 'filter';
  };
  attributes: {
    configuration: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface CategoryPageFeaturedArticleWithListGridBetween
  extends Struct.ComponentSchema {
  collectionName: 'components_category_page_FAWLGB';
  info: {
    displayName: 'Featured Article With List Grid Between';
    icon: 'dashboard';
  };
  attributes: {
    featuredAndGrid: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    sideList: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
  };
}

export interface CategoryPageFeaturedArticleWithSideList
  extends Struct.ComponentSchema {
  collectionName: 'components_category_page_FAWSL';
  info: {
    displayName: 'Featured Article with Side List';
    icon: 'layout';
  };
  attributes: {
    featuredArticles: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    sideList: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
  };
}

export interface CategoryPageHighlightedArticleWithMultiArticleGrid
  extends Struct.ComponentSchema {
  collectionName: 'components_category_page_HAWMAGS';
  info: {
    description: '';
    displayName: 'Highlighted Article with Multi-Article Grid';
    icon: 'bulletList';
  };
  attributes: {
    ads: Schema.Attribute.Component<'molecules.ad-placement', true>;
    configuration: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface CategoryPageHorizontalCarouselOfArticles
  extends Struct.ComponentSchema {
  collectionName: 'components_category_page_HCOA';
  info: {
    description: '';
    displayName: 'Horizontal Carousel of Articles';
    icon: 'grid';
  };
  attributes: {
    items: Schema.Attribute.Component<'molecules.topic-item-carousel', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CategoryPageMultiArticleGridWithAdvertisements
  extends Struct.ComponentSchema {
  collectionName: 'components_category_page_MAGWA';
  info: {
    displayName: 'Multi-Article Grid with Advertisements';
    icon: 'dashboard';
  };
  attributes: {
    configuration: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    leftcolumn: Schema.Attribute.Component<'shared.sidecolumn-left', false>;
    rightcolumn: Schema.Attribute.Component<
      'shared.sidecolumn-category',
      false
    >;
    thumbnailsize: Schema.Attribute.Enumeration<['small', 'medium', 'large']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'medium'>;
    title: Schema.Attribute.String;
  };
}

export interface CategoryPageVerticalArticleListWithDetailedPreview
  extends Struct.ComponentSchema {
  collectionName: 'components_category_page_VALWDP';
  info: {
    description: '';
    displayName: 'Vertical Article List with Detailed Preview';
    icon: 'bulletList';
  };
  attributes: {
    adsSets: Schema.Attribute.Relation<'oneToMany', 'api::ads-set.ads-set'>;
    configuration: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface ConfigurationArticlesConfiguration
  extends Struct.ComponentSchema {
  collectionName: 'components_config_articles_configs';
  info: {
    description: '';
    displayName: 'ArticlesConfiguration';
    icon: 'cog';
  };
  attributes: {
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    count: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<4>;
    paidContent: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    subcategories: Schema.Attribute.Relation<
      'oneToMany',
      'api::subcategory.subcategory'
    >;
  };
}

export interface ConfigurationCategoryComponentConfiguration
  extends Struct.ComponentSchema {
  collectionName: 'components_configuration_CCCs';
  info: {
    description: '';
    displayName: 'Category Component Configuration';
    icon: 'cog';
  };
  attributes: {
    displayCount: Schema.Attribute.Integer;
    lapInterval: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<30>;
    maxArticles: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    subcategory: Schema.Attribute.Relation<
      'oneToOne',
      'api::subcategory.subcategory'
    >;
  };
}

export interface ConfigurationEwAds extends Struct.ComponentSchema {
  collectionName: 'components_configuration_ew_ads';
  info: {
    description: '';
    displayName: 'EW Ads';
    icon: 'earth';
  };
  attributes: {
    adsBetweenArticles: Schema.Attribute.Relation<
      'oneToMany',
      'api::ads-set.ads-set'
    >;
    defaultSideAds: Schema.Attribute.Relation<
      'oneToMany',
      'api::ads-set.ads-set'
    >;
    sideEndlessAds: Schema.Attribute.Relation<
      'oneToMany',
      'api::ads-set.ads-set'
    >;
  };
}

export interface ConfigurationFfAds extends Struct.ComponentSchema {
  collectionName: 'components_configuration_ff_ads';
  info: {
    description: '';
    displayName: 'FF Ads';
    icon: 'earth';
  };
  attributes: {
    adsBetweenArticles: Schema.Attribute.Relation<
      'oneToMany',
      'api::ads-set.ads-set'
    >;
    defaultSideAds: Schema.Attribute.Relation<
      'oneToMany',
      'api::ads-set.ads-set'
    >;
  };
}

export interface ConfigurationSubscriptionOffer extends Struct.ComponentSchema {
  collectionName: 'components_configuration_subscription_offers';
  info: {
    description: '';
    displayName: 'subscriptionOffer';
    icon: 'star';
  };
  attributes: {
    benefits: Schema.Attribute.Component<'offers.offer-benefits', true> &
      Schema.Attribute.Required;
    billingPeriod: Schema.Attribute.String & Schema.Attribute.Required;
    ctaLabel: Schema.Attribute.String;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    mostPopular: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    price: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    stripePriceId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactUsContactForm extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_contact_forms';
  info: {
    displayName: 'contactForm';
    icon: 'user';
  };
  attributes: {
    inputEmail: Schema.Attribute.Component<'molecules.input-wrapper', false> &
      Schema.Attribute.Required;
    inputMessage: Schema.Attribute.Component<'molecules.input-wrapper', false> &
      Schema.Attribute.Required;
    inputSubject: Schema.Attribute.Component<'molecules.input-wrapper', false> &
      Schema.Attribute.Required;
    inputTopic: Schema.Attribute.Component<'molecules.input-wrapper', false> &
      Schema.Attribute.Required;
    submitButton: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    topics: Schema.Attribute.Component<'molecules.short-text-list', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
  };
}

export interface ContactUsHelpCategoryBlock extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_help_category_blocks';
  info: {
    description: '';
    displayName: 'Help category block';
  };
  attributes: {
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
    emailList: Schema.Attribute.Component<'molecules.short-text-list', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactUsImage extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_images';
  info: {
    displayName: 'Image';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface ContactUsTopSection extends Struct.ComponentSchema {
  collectionName: 'components_contact_us_top_sections';
  info: {
    displayName: 'Top Section';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    description: Schema.Attribute.Blocks & Schema.Attribute.Required;
  };
}

export interface HomepageArticleGallery extends Struct.ComponentSchema {
  collectionName: 'components_homepage_article_galleries';
  info: {
    description: '';
    displayName: 'Article gallery';
    icon: 'grid';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    background: Schema.Attribute.Enumeration<['white', 'gray']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'white'>;
    leftcolumn: Schema.Attribute.Component<'shared.sidecolumn-left', false>;
    rightcolumn: Schema.Attribute.Component<'shared.sidecolumn', false>;
    thumbnailsize: Schema.Attribute.Enumeration<['small', 'medium', 'large']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'medium'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageArticlesSlider extends Struct.ComponentSchema {
  collectionName: 'components_homepage_articles_sliders';
  info: {
    displayName: 'Articles slider';
    icon: 'apps';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    title: Schema.Attribute.String;
  };
}

export interface HomepageCategorySlider extends Struct.ComponentSchema {
  collectionName: 'components_homepage_category_sliders';
  info: {
    description: '';
    displayName: 'CategorySlider';
    icon: 'grid';
  };
  attributes: {
    categories: Schema.Attribute.Component<'molecules.category-card', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageDynamicArticleGallery extends Struct.ComponentSchema {
  collectionName: 'components_homepage_dynamic_article_galleries';
  info: {
    displayName: 'Dynamic Article Gallery';
    icon: 'dashboard';
  };
  attributes: {
    background: Schema.Attribute.Enumeration<['white', 'gray']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'white'>;
    config: Schema.Attribute.Component<
      'configuration.articles-configuration',
      false
    > &
      Schema.Attribute.Required;
    leftcolumn: Schema.Attribute.Component<'shared.sidecolumn', false>;
    rightcolumn: Schema.Attribute.Component<'shared.sidecolumn', false>;
    thumbnailsize: Schema.Attribute.Enumeration<['small', 'medium', 'large']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'medium'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageFeaturedArticleListAd extends Struct.ComponentSchema {
  collectionName: 'components_homepage_FALA';
  info: {
    description: '';
    displayName: 'Featured Article + list + ad';
    icon: 'layer';
  };
  attributes: {
    adsSet: Schema.Attribute.Relation<'oneToOne', 'api::ads-set.ads-set'>;
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    mainarticle: Schema.Attribute.Relation<'oneToOne', 'api::article.article'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageFeaturedArticlesWithSubtitles
  extends Struct.ComponentSchema {
  collectionName: 'components_homepage_feat_art_subt';
  info: {
    description: '';
    displayName: 'Featured articles with subtitles';
    icon: 'layer';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_homepage_hero_sections';
  info: {
    description: '';
    displayName: 'hero section';
    icon: 'house';
  };
  attributes: {
    adsSet: Schema.Attribute.Relation<'oneToOne', 'api::ads-set.ads-set'>;
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    defaultCta: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Check out now'>;
    lapInterval: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 600;
          min: 5;
        },
        number
      > &
      Schema.Attribute.DefaultTo<60>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageHighlightedArticleWithMultiArticleGrid
  extends Struct.ComponentSchema {
  collectionName: 'components_homepage_HAWMAG';
  info: {
    description: '';
    displayName: 'Highlighted Article with Multi-Article Grid';
    icon: 'dashboard';
  };
  attributes: {
    adsSets: Schema.Attribute.Relation<'oneToMany', 'api::ads-set.ads-set'>;
    featuredArticle: Schema.Attribute.Relation<
      'oneToOne',
      'api::article.article'
    >;
    grid: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    list: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageQuoteOfTheDay extends Struct.ComponentSchema {
  collectionName: 'components_homepage_quote_of_the_days';
  info: {
    description: '';
    displayName: 'quote of the day';
    icon: 'quote';
  };
  attributes: {
    author: Schema.Attribute.Component<'molecules.quote-author', false> &
      Schema.Attribute.Required;
    quote: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageQuoteOfTheDayTrendingTags
  extends Struct.ComponentSchema {
  collectionName: 'components_homepage_quote_of_the_day_trending_tags';
  info: {
    description: '';
    displayName: 'Quote Of The Day + Links';
    icon: 'quote';
  };
  attributes: {
    author: Schema.Attribute.Component<'molecules.quote-author', false> &
      Schema.Attribute.Required;
    links: Schema.Attribute.Component<'menu.direct-menu', true> &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 8;
          min: 1;
        },
        number
      >;
    quote: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface HomepageTicker extends Struct.ComponentSchema {
  collectionName: 'components_homepage_tickers';
  info: {
    description: '';
    displayName: 'ticker';
    icon: 'layer';
  };
  attributes: {
    mobileName: Schema.Attribute.String;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MediaKitMediaKit extends Struct.ComponentSchema {
  collectionName: 'components_media_kit_media_kits';
  info: {
    description: '';
    displayName: 'Media Kit';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MenuCategoryLink extends Struct.ComponentSchema {
  collectionName: 'components_menu_category_links';
  info: {
    displayName: 'CategoryLink';
    icon: 'attachment';
  };
  attributes: {
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
  };
}

export interface MenuDirectMenu extends Struct.ComponentSchema {
  collectionName: 'components_menu_direct_menus';
  info: {
    description: '';
    displayName: 'CustomLink';
    icon: 'attachment';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MenuExpandableMenu extends Struct.ComponentSchema {
  collectionName: 'components_menu_expandable_menus';
  info: {
    description: '';
    displayName: 'Expandable Menu';
    icon: 'layer';
  };
  attributes: {
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
  };
}

export interface MenuMenuTagList extends Struct.ComponentSchema {
  collectionName: 'components_menu_menu_tag_lists';
  info: {
    description: '';
    displayName: 'MenuTagList';
    icon: 'bulletList';
  };
  attributes: {
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MenuSubcategorylist extends Struct.ComponentSchema {
  collectionName: 'components_menu_subcategorylists';
  info: {
    description: '';
    displayName: 'MenuSubcategoryList';
    icon: 'bulletList';
  };
  attributes: {
    subcategories: Schema.Attribute.Relation<
      'oneToMany',
      'api::subcategory.subcategory'
    >;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MoleculesAdMedia extends Struct.ComponentSchema {
  collectionName: 'components_molecules_ad_medias';
  info: {
    displayName: 'AdMedia';
    icon: 'landscape';
  };
  attributes: {
    media: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    size: Schema.Attribute.Enumeration<
      [
        'w160xh600',
        'w300xh125',
        'w300xh250',
        'w300xh600',
        'w336xh280',
        'w970xh90',
        'w970xh250',
      ]
    > &
      Schema.Attribute.Required;
  };
}

export interface MoleculesAdPlacement extends Struct.ComponentSchema {
  collectionName: 'components_molecules_ad_placements';
  info: {
    description: '';
    displayName: 'AdPlacement';
    icon: 'lightbulb';
  };
  attributes: {
    adsSet: Schema.Attribute.Relation<'oneToOne', 'api::ads-set.ads-set'>;
  };
}

export interface MoleculesArticlelist extends Struct.ComponentSchema {
  collectionName: 'components_molecules_articlelists';
  info: {
    description: '';
    displayName: 'articlelist';
    icon: 'bulletList';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    showArticleThumbnails: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MoleculesArticlelistCategory extends Struct.ComponentSchema {
  collectionName: 'components_molecules_articlelists_category';
  info: {
    description: '';
    displayName: 'articlelistcategory';
    icon: 'bulletList';
  };
  attributes: {
    configuration: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    showArticleThumbnails: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MoleculesAuthorSocials extends Struct.ComponentSchema {
  collectionName: 'components_molecules_author_socials';
  info: {
    displayName: 'AuthorSocials';
    icon: 'earth';
  };
  attributes: {
    facebook: Schema.Attribute.String;
    x: Schema.Attribute.String;
  };
}

export interface MoleculesBenefits extends Struct.ComponentSchema {
  collectionName: 'components_molecules_benefits';
  info: {
    displayName: 'Benefits';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MoleculesBottomFooter extends Struct.ComponentSchema {
  collectionName: 'components_molecules_bottom_footers';
  info: {
    description: '';
    displayName: 'Bottom footer';
    icon: 'eye';
  };
  attributes: {
    copyrightText: Schema.Attribute.String & Schema.Attribute.Required;
    disclaimerText: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface MoleculesCategoryCard extends Struct.ComponentSchema {
  collectionName: 'components_molecules_category_cards';
  info: {
    description: '';
    displayName: 'Category Card';
  };
  attributes: {
    category: Schema.Attribute.Relation<'oneToOne', 'api::category.category'>;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface MoleculesFeatured extends Struct.ComponentSchema {
  collectionName: 'components_molecules_featureds';
  info: {
    displayName: 'featured';
    icon: 'star';
  };
  attributes: {
    ctaLabel: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.String & Schema.Attribute.Required;
    media: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MoleculesFormWithTopics extends Struct.ComponentSchema {
  collectionName: 'components_molecules_form_with_topics';
  info: {
    displayName: 'FormWithTopics';
    icon: 'user';
  };
  attributes: {};
}

export interface MoleculesInputWrapper extends Struct.ComponentSchema {
  collectionName: 'components_molecules_input_wrappers';
  info: {
    displayName: 'InputWrapper';
    icon: 'stack';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    placeholder: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MoleculesLink extends Struct.ComponentSchema {
  collectionName: 'components_molecules_links';
  info: {
    description: '';
    displayName: 'Link';
    icon: 'attachment';
  };
  attributes: {
    href: Schema.Attribute.String & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    showOnlyIcon: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface MoleculesLinksList extends Struct.ComponentSchema {
  collectionName: 'components_molecules_links_lists';
  info: {
    description: '';
    displayName: 'Links list';
    icon: 'bulletList';
  };
  attributes: {
    links: Schema.Attribute.Component<'molecules.link', true> &
      Schema.Attribute.Required;
    showOnSideFooter: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MoleculesMainArticle extends Struct.ComponentSchema {
  collectionName: 'components_molecules_main_articles';
  info: {
    description: '';
    displayName: 'mainArticle';
  };
  attributes: {
    article: Schema.Attribute.Relation<'oneToOne', 'api::article.article'>;
    ctaLabel: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface MoleculesQuoteAuthor extends Struct.ComponentSchema {
  collectionName: 'components_molecules_quote_authors';
  info: {
    displayName: 'QuoteAuthor';
    icon: 'user';
  };
  attributes: {
    fullname: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String;
  };
}

export interface MoleculesShortTextList extends Struct.ComponentSchema {
  collectionName: 'components_molecules_short_text_lists';
  info: {
    displayName: 'ShortTextList';
    icon: 'bulletList';
  };
  attributes: {
    entry: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MoleculesTagslist extends Struct.ComponentSchema {
  collectionName: 'components_molecules_tagslists';
  info: {
    description: '';
    displayName: 'tagslist';
    icon: 'priceTag';
  };
  attributes: {
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface MoleculesTopicItemCarousel extends Struct.ComponentSchema {
  collectionName: 'components_molecules_topic_item_carousels';
  info: {
    displayName: 'TopicItemCarousel';
    icon: 'television';
  };
  attributes: {
    articles: Schema.Attribute.Relation<'oneToMany', 'api::article.article'>;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NewsletterFormSection extends Struct.ComponentSchema {
  collectionName: 'components_newsletter_form_sections';
  info: {
    description: '';
    displayName: 'Form section';
  };
  attributes: {
    button: Schema.Attribute.String & Schema.Attribute.Required;
    formBackground: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    formTitle: Schema.Attribute.String & Schema.Attribute.Required;
    inputEmail: Schema.Attribute.Component<'molecules.input-wrapper', false> &
      Schema.Attribute.Required;
  };
}

export interface NewsletterPremiumInformationSection
  extends Struct.ComponentSchema {
  collectionName: 'components_newsletter_premium_information_sections';
  info: {
    description: '';
    displayName: 'Premium Information Section';
  };
  attributes: {
    benefits: Schema.Attribute.Component<'molecules.short-text-list', true>;
    billingPeriod: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'month'>;
    button: Schema.Attribute.String & Schema.Attribute.Required;
    description: Schema.Attribute.String;
    price: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    stripePriceId: Schema.Attribute.String & Schema.Attribute.Required;
    subtitle: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface OffersOfferBenefits extends Struct.ComponentSchema {
  collectionName: 'components_offers_offer_benefits';
  info: {
    displayName: 'Offer benefits';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SeoBacklinkingBenefit extends Struct.ComponentSchema {
  collectionName: 'components_seo_backlinking_benefits';
  info: {
    description: '';
    displayName: 'benefit';
    icon: 'plus';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    icon: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SeoBacklinkingOffers extends Struct.ComponentSchema {
  collectionName: 'components_seo_backlinking_offers';
  info: {
    description: '';
    displayName: 'offers';
    icon: 'attachment';
  };
  attributes: {
    benefits: Schema.Attribute.Component<'seo-backlinking.benefit', true> &
      Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    maxBacklinks: Schema.Attribute.Integer & Schema.Attribute.Required;
    mostPopular: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    price: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    regularPrice: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    uuid: Schema.Attribute.Text;
  };
}

export interface SharedNewsletterConfiguration extends Struct.ComponentSchema {
  collectionName: 'components_shared_newsletter_configurations';
  info: {
    displayName: 'NewsletterConfiguration';
    icon: 'connector';
  };
  attributes: {
    showNewsletterSignup: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    source: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'seo';
    icon: 'search';
  };
  attributes: {
    keywords: Schema.Attribute.Text &
      Schema.Attribute.DefaultTo<'ewellness magazine supplements wellshop wellness shop sales funnels wellness magazine health modern scientific health care mind body yoga meditation superfood fitness brawo ewellnessmag.com news healthy directories'>;
    metaDescription: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
        minLength: 50;
      }>;
    metaImage: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    metaImageUrl: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface SharedSeoSinglePage extends Struct.ComponentSchema {
  collectionName: 'components_shared_seo_single_pages';
  info: {
    description: '';
    displayName: 'SEOSinglePage';
    icon: 'information';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface SharedSidecolumn extends Struct.ComponentSchema {
  collectionName: 'components_shared_sidecolumns';
  info: {
    description: '';
    displayName: 'sidecolumn';
    icon: 'cube';
  };
  attributes: {
    adsSets: Schema.Attribute.Relation<'oneToMany', 'api::ads-set.ads-set'>;
    articlelist: Schema.Attribute.Component<'molecules.articlelist', false>;
    newsletterConfiguration: Schema.Attribute.Component<
      'shared.newsletter-configuration',
      false
    >;
  };
}

export interface SharedSidecolumnCategory extends Struct.ComponentSchema {
  collectionName: 'components_shared_sidecolumn_category';
  info: {
    description: '';
    displayName: 'sidecolumn-category';
    icon: 'cube';
  };
  attributes: {
    adsSets: Schema.Attribute.Relation<'oneToMany', 'api::ads-set.ads-set'>;
    articlelist: Schema.Attribute.Component<
      'molecules.articlelist-category',
      false
    >;
    newsletterConfiguration: Schema.Attribute.Component<
      'shared.newsletter-configuration',
      false
    >;
  };
}

export interface SharedSidecolumnLeft extends Struct.ComponentSchema {
  collectionName: 'components_shared_sidecolumn_left';
  info: {
    description: '';
    displayName: 'left sidecolumn';
    icon: 'cube';
  };
  attributes: {
    adsSets: Schema.Attribute.Relation<'oneToMany', 'api::ads-set.ads-set'>;
  };
}

export interface SubscribePageFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.Text & Schema.Attribute.Required;
    question: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SubscribePageFrequentlyAskedQuestions
  extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_frequently_asked_questions';
  info: {
    description: '';
    displayName: 'Frequently Asked Questions';
  };
  attributes: {
    questions: Schema.Attribute.Component<'subscribe-page.faq-item', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SubscribePageGiftCardOption extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_gift_card_options';
  info: {
    displayName: 'Gift Card Option';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    stripePriceId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SubscribePageGiftCardsSection extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_gift_cards_sections';
  info: {
    description: '';
    displayName: 'Gift Cards Section';
  };
  attributes: {
    cardOption1: Schema.Attribute.Component<
      'subscribe-page.gift-card-option',
      false
    > &
      Schema.Attribute.Required;
    cardOption2: Schema.Attribute.Component<
      'subscribe-page.gift-card-option',
      false
    > &
      Schema.Attribute.Required;
    cardOption3: Schema.Attribute.Component<
      'subscribe-page.gift-card-option',
      false
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SubscribePageOfferSection extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_offer_sections';
  info: {
    description: '';
    displayName: 'Offer section';
  };
  attributes: {
    bottomText: Schema.Attribute.Text & Schema.Attribute.Required;
    topText1: Schema.Attribute.Text & Schema.Attribute.Required;
    topText2: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SubscribePageSubscriptionOptionCard
  extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_subscription_option_cards';
  info: {
    description: '';
    displayName: 'Subscription Option Card';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    mostPopularOption: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    price: Schema.Attribute.String & Schema.Attribute.Required;
    stripePriceId: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SubscribePageTextSection extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_text_sections';
  info: {
    description: '';
    displayName: 'Text section';
  };
  attributes: {
    paragraphs: Schema.Attribute.Component<
      'subscribe-page.text-section-paragraph',
      true
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SubscribePageTextSectionParagraph
  extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_text_section_paragraphs';
  info: {
    displayName: 'Text section paragraph';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SubscribePageTopSection extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_top_sections';
  info: {
    displayName: 'Top section';
  };
  attributes: {
    features: Schema.Attribute.Component<
      'subscribe-page.top-section-feature',
      true
    > &
      Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SubscribePageTopSectionFeature extends Struct.ComponentSchema {
  collectionName: 'components_subscribe_page_top_section_features';
  info: {
    displayName: 'Top section feature';
  };
  attributes: {
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface WmcWmcHero extends Struct.ComponentSchema {
  collectionName: 'components_wmc_wmc_heroes';
  info: {
    displayName: 'WMC Hero';
    icon: 'star';
  };
  attributes: {
    leftSection: Schema.Attribute.Component<'wmc.wmc-hero-section', false> &
      Schema.Attribute.Required;
    mainSection: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    rightSection: Schema.Attribute.Component<'wmc.wmc-hero-section', false> &
      Schema.Attribute.Required;
  };
}

export interface WmcWmcHeroSection extends Struct.ComponentSchema {
  collectionName: 'components_wmc_wmc_hero_sections';
  info: {
    displayName: 'WMC Hero Section';
    icon: 'collapse';
  };
  attributes: {
    configuration: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    description: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface WmcWmcTrendingSearchResult extends Struct.ComponentSchema {
  collectionName: 'components_wmc_wmc_trending_search_results';
  info: {
    displayName: 'WMC Trending Search Result';
    icon: 'cube';
  };
  attributes: {
    configuration: Schema.Attribute.Component<
      'configuration.category-component-configuration',
      false
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface WmcWmcTrendingSearches extends Struct.ComponentSchema {
  collectionName: 'components_wmc_wmc_trending_searches';
  info: {
    displayName: 'WMC Trending Searches';
    icon: 'search';
  };
  attributes: {
    description: Schema.Attribute.String & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'wmc.wmc-trending-search-result', true> &
      Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'aboutus.about-us': AboutusAboutUs;
      'aboutus.first-text-image-section': AboutusFirstTextImageSection;
      'aboutus.second-text-image-section': AboutusSecondTextImageSection;
      'aboutus.top-section': AboutusTopSection;
      'advertise-with-us.text-with-image-section': AdvertiseWithUsTextWithImageSection;
      'advertise-with-us.top-section': AdvertiseWithUsTopSection;
      'category-page.article-row': CategoryPageArticleRow;
      'category-page.article-slider': CategoryPageArticleSlider;
      'category-page.featured-article-with-list-grid-between': CategoryPageFeaturedArticleWithListGridBetween;
      'category-page.featured-article-with-side-list': CategoryPageFeaturedArticleWithSideList;
      'category-page.highlighted-article-with-multi-article-grid': CategoryPageHighlightedArticleWithMultiArticleGrid;
      'category-page.horizontal-carousel-of-articles': CategoryPageHorizontalCarouselOfArticles;
      'category-page.multi-article-grid-with-advertisements': CategoryPageMultiArticleGridWithAdvertisements;
      'category-page.vertical-article-list-with-detailed-preview': CategoryPageVerticalArticleListWithDetailedPreview;
      'configuration.articles-configuration': ConfigurationArticlesConfiguration;
      'configuration.category-component-configuration': ConfigurationCategoryComponentConfiguration;
      'configuration.ew-ads': ConfigurationEwAds;
      'configuration.ff-ads': ConfigurationFfAds;
      'configuration.subscription-offer': ConfigurationSubscriptionOffer;
      'contact-us.contact-form': ContactUsContactForm;
      'contact-us.help-category-block': ContactUsHelpCategoryBlock;
      'contact-us.image': ContactUsImage;
      'contact-us.top-section': ContactUsTopSection;
      'homepage.article-gallery': HomepageArticleGallery;
      'homepage.articles-slider': HomepageArticlesSlider;
      'homepage.category-slider': HomepageCategorySlider;
      'homepage.dynamic-article-gallery': HomepageDynamicArticleGallery;
      'homepage.featured-article-list-ad': HomepageFeaturedArticleListAd;
      'homepage.featured-articles-with-subtitles': HomepageFeaturedArticlesWithSubtitles;
      'homepage.hero-section': HomepageHeroSection;
      'homepage.highlighted-article-with-multi-article-grid': HomepageHighlightedArticleWithMultiArticleGrid;
      'homepage.quote-of-the-day': HomepageQuoteOfTheDay;
      'homepage.quote-of-the-day-trending-tags': HomepageQuoteOfTheDayTrendingTags;
      'homepage.ticker': HomepageTicker;
      'media-kit.media-kit': MediaKitMediaKit;
      'menu.category-link': MenuCategoryLink;
      'menu.direct-menu': MenuDirectMenu;
      'menu.expandable-menu': MenuExpandableMenu;
      'menu.menu-tag-list': MenuMenuTagList;
      'menu.subcategorylist': MenuSubcategorylist;
      'molecules.ad-media': MoleculesAdMedia;
      'molecules.ad-placement': MoleculesAdPlacement;
      'molecules.articlelist': MoleculesArticlelist;
      'molecules.articlelist-category': MoleculesArticlelistCategory;
      'molecules.author-socials': MoleculesAuthorSocials;
      'molecules.benefits': MoleculesBenefits;
      'molecules.bottom-footer': MoleculesBottomFooter;
      'molecules.category-card': MoleculesCategoryCard;
      'molecules.featured': MoleculesFeatured;
      'molecules.form-with-topics': MoleculesFormWithTopics;
      'molecules.input-wrapper': MoleculesInputWrapper;
      'molecules.link': MoleculesLink;
      'molecules.links-list': MoleculesLinksList;
      'molecules.main-article': MoleculesMainArticle;
      'molecules.quote-author': MoleculesQuoteAuthor;
      'molecules.short-text-list': MoleculesShortTextList;
      'molecules.tagslist': MoleculesTagslist;
      'molecules.topic-item-carousel': MoleculesTopicItemCarousel;
      'newsletter.form-section': NewsletterFormSection;
      'newsletter.premium-information-section': NewsletterPremiumInformationSection;
      'offers.offer-benefits': OffersOfferBenefits;
      'seo-backlinking.benefit': SeoBacklinkingBenefit;
      'seo-backlinking.offers': SeoBacklinkingOffers;
      'shared.newsletter-configuration': SharedNewsletterConfiguration;
      'shared.seo': SharedSeo;
      'shared.seo-single-page': SharedSeoSinglePage;
      'shared.sidecolumn': SharedSidecolumn;
      'shared.sidecolumn-category': SharedSidecolumnCategory;
      'shared.sidecolumn-left': SharedSidecolumnLeft;
      'subscribe-page.faq-item': SubscribePageFaqItem;
      'subscribe-page.frequently-asked-questions': SubscribePageFrequentlyAskedQuestions;
      'subscribe-page.gift-card-option': SubscribePageGiftCardOption;
      'subscribe-page.gift-cards-section': SubscribePageGiftCardsSection;
      'subscribe-page.offer-section': SubscribePageOfferSection;
      'subscribe-page.subscription-option-card': SubscribePageSubscriptionOptionCard;
      'subscribe-page.text-section': SubscribePageTextSection;
      'subscribe-page.text-section-paragraph': SubscribePageTextSectionParagraph;
      'subscribe-page.top-section': SubscribePageTopSection;
      'subscribe-page.top-section-feature': SubscribePageTopSectionFeature;
      'wmc.wmc-hero': WmcWmcHero;
      'wmc.wmc-hero-section': WmcWmcHeroSection;
      'wmc.wmc-trending-search-result': WmcWmcTrendingSearchResult;
      'wmc.wmc-trending-searches': WmcWmcTrendingSearches;
    }
  }
}
