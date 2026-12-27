// /api/tenants  (login required; ownership is checked in the service)
import { Router } from "express";
import * as c from "../controllers/tenant.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { uploadImage } from "../middlewares/upload.middleware.js";
import { validate, validateId } from "../middlewares/validate.middleware.js";
import { createTenantSchema, tenantQuerySchema, updateTenantSchema } from "../validators/tenant.validator.js";

const router = Router();
router.use(protect);
router.param("id", validateId);

router.route("/")
  .get(validate(tenantQuerySchema, "query"), c.list)
  .post(uploadImage("profileImage"), validate(createTenantSchema), c.create);

router.route("/:id")
  .get(c.getOne)
  .put(uploadImage("profileImage"), validate(updateTenantSchema), c.update)
  .delete(c.remove);

export default router;
