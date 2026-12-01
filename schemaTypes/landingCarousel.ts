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
          fields: [
            {
              name: 'caption',
              type: 'string',
              title: 'Caption',
              description:
                'Shown under the photo on the homepage. Example: DE RRUSIE IS A PARIS-BASED MULTIDISCIPLINARY PAINTER.',
            },
          ],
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
