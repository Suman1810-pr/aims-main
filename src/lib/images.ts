// Centralized image assets for AIMS Group website.
// All URLs are ZAI-hosted OSS (z-cdn.chatglm.cn) — stable, embeddable.
// Sourced from web image search; each key lists candidate URLs in priority order.

export const IMAGES = {
  // Hero — full-bleed job-site image
  hero: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c96a9104d708.jpg",

  // Brand card thumbnails (one per brand)
  brands: {
    "lt-construction-equipment":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/4adf4244753c.jpg",
    "komatsu-equipment":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/d171a89cd69c.png",
    "propel-industries":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/58ea4bcbb873.jpg",
    "exxonmobil-lubricants":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0f3a0c74d4cf.jpg",
    "ascenso-tyres":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/63846f4c2044.jpg",
    "propel-ev":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/35d8a34ffdb1.jpg",
  },

  // Brand page hero images (larger, more dramatic — different from card thumbs)
  brandHeroes: {
    "lt-construction-equipment":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c2c6d96756c4.jpg",
    "komatsu-equipment":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/5ef632a396ab.jpeg",
    "propel-industries":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/b71b2e575386.jpg",
    "exxonmobil-lubricants":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c8a705112268.jpg",
    "ascenso-tyres":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/42fccb3d5b18.jpg",
    "propel-ev":
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/2290d684e0e6.jpg",
  },

  // Section / context images
  about: {
    team: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/2c9bf1ad398e.jpg",
    technician:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/0f505436ffd6.jpg",
    factory:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/80c306211b6a.jpg",
  },

  service: {
    primary:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/7841fc596fde.jpg",
    technician2:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/92c861be8ac4.jpg",
  },

  industries: {
    construction:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/85193ec1cdc1.jpg",
    infrastructure:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c6cb0526f212.jpg",
    mining:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/78df86ac0586.jpg",
    crushing:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/2c5172ff3d07.jpeg",
    fleet:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/688479144469.jpg",
    factory:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/9e45a9e55b42.jpg",
    ev:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/35d8a34ffdb1.jpg",
  },

  locations: {
    gujarat:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/3b44b55cb7b5.jpeg",
    ahmedabad:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/4104f7fd1519.jpg",
  },

  // Generic supplementary
  spareParts:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/29e0be124416.jpg",
} as const;

export type BrandKey = keyof typeof IMAGES.brands;
