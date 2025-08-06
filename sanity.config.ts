import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemaTypes'
import {markdownSchema} from 'sanity-plugin-markdown'
import {media} from 'sanity-plugin-media'

export default defineConfig({
  name: 'default',
  title: 'talome-cms',

  projectId: 'hn0qvgdm',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Base')
          .items([
            // Landing Info
            S.listItem()
              .title('Landing Information')
              .icon(() => '🛬')
              .child(S.document().title('Landing Information').schemaType('landingInformation')),

            // Landing Carousel
            S.listItem()
              .title('Landing Carousel')
              .icon(() => '🎠')
              .child(S.document().title('Landing Carousel').schemaType('landingCarousel')),
          ]),
    }),
    markdownSchema(),
    media({
      creditLine: {
        enabled: false,
      },
      maximumUploadSize: 1000000000,
    }),
  ],

  schema: {
    types: schemaTypes,
  },
})
