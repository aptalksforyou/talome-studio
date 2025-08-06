export default {
  name: 'landingInformation',
  title: 'Landing Information',
  type: 'document',
  fields: [
    {
      name: 'statement',
      title: 'Statement',
      type: 'text',
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string',
    },
    {
      name: 'instagram',
      title: 'Instagram',
      type: 'string',
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Landing Information',
      }
    },
  },
}
