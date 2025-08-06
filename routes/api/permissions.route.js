import { createRoutes } from "../base/route.factory.js";
import { PermissionsController } from "../../src/controllers/index.js";

export default createRoutes({
  controller: PermissionsController,
  middleware: "permissionsMiddleware",
  entityName: "Permission",
  routes: {}, // Sin rutas custom - solo CRUD
});