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
          preview: {
            select: {filename: 'asset.originalFilename', caption: 'caption', media: 'asset'},
            prepare: ({filename, caption, media}: {filename?: string; caption?: string; media?: unknown}) => ({
              title: filename,
              subtitle: caption,
              media,
            }),
          },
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
