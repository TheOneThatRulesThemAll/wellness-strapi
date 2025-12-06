import { parse } from "pg-connection-string";

export default ({ env }) => {
  const config = parse(
    env("DATABASE_URL", "postgres://postgres:@localhost:5432/strapi")
  );
  return {
    connection: {
      client: "postgres",
      connection: {
        host: config.host,
        port: config.port,
        database: config.database,
        user: config.user,
        password: config.password,
        ssl: false,
      },
      debug: false,
    },
  };
};
