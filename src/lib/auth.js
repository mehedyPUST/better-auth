import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";


const client = new MongoClient(process.env.AUTH_DB_URI);
const db = client.db('My-First-DB');
export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
        // requireEmailVerification: true,
    },
    database: mongodbAdapter(db, {

        client
    }),

});