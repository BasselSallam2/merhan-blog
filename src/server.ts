// import "@config/redis/init";
import { connectDB } from "@config/db.config";
import { postModel } from "@modules/POST/post.schema";
import { devLogger } from "@utils/devLogger";
import { getEnv } from "@utils/envHelper";
import app from "app";
import { seeder } from "seeders/seeder";


const startServer = async () => {
	await connectDB();
	devLogger("Server Connected With DB Successfully");
	await seeder();
	// await postModel.updateMany({category: "6921af3ceb5a591eb8b41cd7"} , {image: ["https://res.cloudinary.com/dxtldumls/image/upload/v1763819042/app_uploads/j9olvysdlkubporrwfas.png"]})
	app.listen(getEnv("PORT"), () => {
		devLogger(`Server started at port ${getEnv("PORT")}`);
	});
};

startServer();
