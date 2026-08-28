
import prisma from "./lib/prisma";

import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients";

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors";

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments";

async function main() {
  console.log("\n── Patients ──────────────────────────");

  // CREATE
  const patient = await createPatient({
    name: "Test Patient",
    email: "test.patient@example.com",
    phone: "9999999999",
  });
  console.log("Created:", patient.name, patient.id);

  // READ ONE
  const found = await getPatient(patient.id);
  console.log("Found:", found.name);

  // UPDATE
  const updated = await updatePatientPhone(
    patient.id,
    "8888888888"
  );
  console.log("Updated phone:", updated.phone);

  // SEARCH
  const results = await searchPatients("Test");
  console.log("Search results:", results.length);

  console.log("\n── Doctors ───────────────────────────");

  // CREATE
  const doctor = await createDoctor({
    name: "Dr. Test",
    specialty: "General Medicine",
    email: "dr.test@hospital.io",
  });
  console.log("Created:", doctor.name, doctor.id);

  // READ ONE
  const foundDoctor = await getDoctor(doctor.id);
  console.log("Found:", foundDoctor.name);

  // SEARCH BY SPECIALTY
  const specialists = await listDoctorsBySpecialty("General");
  console.log("General Medicine doctors:", specialists.length);

  console.log("\n── Appointments ──────────────────────");

  // CREATE WITH RELATIONS
  const appt = await bookAppointment(
    patient.id,
    doctor.id,
    new Date("2026-12-01T09:00:00"),
    "Initial consultation"
  );
  console.log("Booked:", appt.id, "for", appt.patient.name);

  // READ FULL APPOINTMENT
  const full = await getAppointmentFull(appt.id);
  console.log(
    "Full fetch:",
    full.patient.name,
    "with",
    full.doctor.name
  );

  // UPCOMING APPOINTMENTS
  const schedule = await getDoctorUpcomingAppointments(doctor.id);
  console.log(
    "Doctor schedule:",
    schedule.length,
    "appointment(s)"
  );

  // UPDATE STATUS
  const cancelled = await setAppointmentStatus(
    appt.id,
    "cancelled"
  );
  console.log("Status updated to:", cancelled.status);

  // TEST CANCEL ALL FUNCTION
  const cancelledCount = await cancelAllPatientAppointments(patient.id);
  console.log("Appointments cancelled:", cancelledCount);

  console.log("\n── Cleanup ───────────────────────────");

  // DELETE APPOINTMENT USING CRUD FUNCTION
  await deleteAppointment(appt.id);

  // DELETE PATIENT USING CRUD FUNCTION
  await deletePatient(patient.id);

  // DELETE DOCTOR USING CRUD FUNCTION
  await deleteDoctor(doctor.id);

  console.log("Test data cleaned up.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
