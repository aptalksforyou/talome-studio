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
}
