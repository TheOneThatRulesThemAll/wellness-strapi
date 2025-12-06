export default ({ env }: { env: any }) => ({
  // email: {
  //   config: {
  //     provider: '@strapi/provider-email-nodemailer',
  //     providerOptions: {
  //       host: env('SMTP_HOST', 'localhost'),
  //       port: env.int('SMTP_PORT', 1025),
  //       auth: {
  //         user: env('SMTP_USERNAME'),
  //         pass: env('SMTP_PASSWORD'),
  //       },
  //       secure: false,
  //     },
  //     settings: {
  //       defaultFrom: env('SMTP_USERNAME'),
  //       defaultReplyTo: env('SMTP_USERNAME'),
  //     },
  //   },
  // },
  upload: {
    config: {
      s3Options: {
        provider: "@strapi/provider-upload-aws-s3",
        providerOptions: {
          credentials: {
            accessKeyId: env("AWS_ACCESS_KEY_ID"),
            secretAccessKey: env("AWS_ACCESS_SECRET"),
          },
          region: env("AWS_REGION"),
          params: {
            Bucket: env("AWS_BUCKET"),
          },
        },
      },
    },
  },
  "strapi-v5-plugin-populate-deep": {
    config: {
      defaultDepth: 10,
      maxDepth: 10,
      enableDeepPopulate: true,
    },
  },
});
