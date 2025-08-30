const prisma = require("../prisma/client");

exports.createPatient = async (req, res) => {
  try {
    const { name, gender, phone, dob, address } = req.body;
    const patient = await prisma.patient.create({
      data: { name, gender, phone, dob: new Date(dob), address },
    });
    res.status(201).json(patient);
  } catch (err) {
    res.status(500).json({ error: "Failed to create patient" });
  }
};

exports.getPatients = async (req, res) => {
  try {
    const patients = await prisma.patient.findMany();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch patients" });
  }
};
