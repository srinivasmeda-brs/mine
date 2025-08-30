const express = require("express");
const router = express.Router();
const patientController = require("../controllers/patientController");
const verifyToken = require("../auth/verifyToken");
const verifyPermission = require("../auth/verifyPermission");
const PERMS = require("../utils/permissions");

router.post(
  "/",
  verifyToken,
  verifyPermission(PERMS.CREATE_PATIENT),
  patientController.createPatient
);

router.get(
  "/",
  verifyToken,
  verifyPermission(PERMS.READ_PATIENT),
  patientController.getPatients
);

module.exports = router;
