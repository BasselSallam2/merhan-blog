import { userModel } from "@modules/Users/users.schema";
import { roleModel } from "@modules/Roles/role.schema";

export const adminCredentialsSeeder = async () => {
	const adminRole = await roleModel.findOne({ name: "admin" });
	const admin = await userModel.findOne({ email: "merhan@admin.com", role: adminRole._id });
	if (!admin)
		await userModel.create({
			email: "merhan@admin.com",
			role: adminRole._id,
			name: "admin",
			password: "admin",
			phoneNumber: "+201096072229",
			phoneVerified: true,
			premium: true,
			verified: true,
		});
};
