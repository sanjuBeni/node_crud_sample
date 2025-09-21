import { config } from "dotenv";
config({path : "./.env"});

const configdata = {
    MONGODB_URL : String(process.env.MONGODB_URL),
    PORT : process.env.PORT || 8080,
    DATABASE_NAME : String(process.env.DATABASE_NAME),
}

export default configdata