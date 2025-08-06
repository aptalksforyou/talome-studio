export default {
  name: 'landingCarousel',
  title: 'Landing Carousel',
  type: 'document',
  fields: [
    {
      name: 'images',
      type: 'array',
      of: [
        {
          type: 'image',
        },
      ],
      title: 'Images',
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Landing Carousel',
      }
    },
  },
}
