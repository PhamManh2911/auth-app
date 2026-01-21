// src/config/passport.ts
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { env } from "./config/env";
import { userService } from "./services/user.service";

passport.use(
  new GoogleStrategy(
    {
      clientID: env.googleClientId,
      clientSecret: env.googleClientSecret,
      callbackURL: "/auth/google/callback",
    },
    async (_, __, profile, done) => {
      try {
        const email = profile.emails?.[0].value;

        if (!email) {
          return done(new Error("No email found in Google profile"));
        }
        let user = await userService.getUserByEmail(email);

        if (!user) {
          user = await userService.createUser({
            email,
            googleId: profile.id,
            name: profile.displayName,
            avatar: profile.photos?.[0].value,
          });
        }

        done(null, user);
      } catch (err) {
        done(err);
      }
    }
  )
);
