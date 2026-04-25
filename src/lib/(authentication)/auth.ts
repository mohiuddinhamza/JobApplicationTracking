import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
import { nextCookies } from "better-auth/next-js";
import { Resend } from "resend";
import { initializeUserBoard } from "../init-user-board";


const resend = new Resend(process.env.RESEND_API_KEY!);
const client = new MongoClient(process.env.MONGODB_URI!);
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
    disableTransactions: true
  } as any),

  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  secret: process.env.BETTER_AUTH_SECRET,

  account: {
    accountLinking: {
      enabled: true,
    },
    modelName: "accounts",
  },

  
  emailAndPassword: {
    enabled: true,
    autoSignInAfterSignUp: true,
    sendResetPassword: async ({ user, url }) => {
      await resend.emails.send({

        from: "Job Hunter <onboarding@resend.dev>", 
        to: user.email,
        subject: "Reset Your Password",
        html: `
          <p>Hi ${user.name},</p>
          <p>Click the link below to reset your password. This link will expire in 1 hour.</p>
          <a href="${url}">Reset Password</a>
          <p>If you didn't request this, you can safely ignore this email.</p>
        `,
      });
    },
  },

  databaseHooks: {
    user:{
      create: {
        after: async (user)=>{
          if (user){
           console.log("Hook triggered for user:", user.email);
          await initializeUserBoard(user.id)
        }
      },
      }
    }
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },

  
  user: { modelName: "users" },
  session: { modelName: "sessions" },
  verification: { modelName: "verifications" },

  plugins: [nextCookies()],
});