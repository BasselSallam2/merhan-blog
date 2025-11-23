import { rolesSeeder } from "./defult/role.seeder";
import { adminCredentialsSeeder } from "./defult/admin.seeder";
import { footerSedder } from "./defult/footer.seeder";

export const seeder = async () => {
   await rolesSeeder();
   await adminCredentialsSeeder();
   await footerSedder();
}