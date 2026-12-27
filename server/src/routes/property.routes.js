// /api/properties  (login required; ownership is checked in the service)
import { Router } from "express";
import * as c from "../controllers/property.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { uploadImage } from "../middlewares/upload.middleware.js";
import { validate, validateId } from "../middlewares/validate.middleware.js";
import { createPropertySchema, propertyQuerySchema, updatePropertySchema } from "../validators/property.validator.js";

const router = Router();
router.use(protect);
router.param("id", validateId);

router.route("/")
  .get(validate(propertyQuerySchema, "query"), c.list)
  .post(uploadImage("image"), validate(createPropertySchema), c.create);

router.route("/:id")
  .get(c.getOne)
  .put(uploadImage("image"), validate(updatePropertySchema), c.update)
  .delete(c.remove);

export default router;
