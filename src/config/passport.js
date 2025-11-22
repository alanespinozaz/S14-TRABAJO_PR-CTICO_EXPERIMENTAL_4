import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import Usuario from "../models/Usuario.js";
import jwt from "jsonwebtoken";
console.log("ID:", process.env.GOOGLE_CLIENT_ID);
console.log("SECRET:", process.env.GOOGLE_CLIENT_SECRET);
console.log("CALLBACK:", process.env.GOOGLE_CALLBACK_URL);

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const correo = profile.emails?.[0]?.value;

        if (!correo) {
          return done(new Error("Google no proporcionó un correo electrónico"), null);
        }

        const nombre = profile.displayName;

        let usuario = await Usuario.findOne({ correo });

        if (!usuario) {
          usuario = await Usuario.create({
            nombre,
            correo,
            password: "google_oauth_user",
          });
        }

        const token = jwt.sign(
          { id: usuario._id },
          process.env.JWT_SECRET,
          { expiresIn: "1h" }
        );

        return done(null, { usuario, token });
      } catch (error) {
        done(error, null);
      }
    }
  )
);

export default passport;
