import "express-session";

declare module "express-session" {
  interface SessionData {
    foodiverseToken?: string;
    foodiverseUser?: {
      uuid: string;
      first_name: string;
      surname: string;
      email: string;
      organisation: {
        uuid: string;
        name: string;
      };
    };
  }
}
