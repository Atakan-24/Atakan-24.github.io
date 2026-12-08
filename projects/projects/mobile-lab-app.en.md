# mobile-lab-app

Private · Application · 2026-12-08

One build for a US mobile blood-draw service: booking website, installable patient app and a clinic portal with ten sections. English and Spanish. Client build, anonymised, private source.

## Purpose

Patients book a home visit, follow it live and see how many draws are left in their package. The clinic plans appointments and staff in one place.

![Structure](../diagrams/mobile-lab-app.en.svg)

## Features

- Four-step booking with saved addresses, price review and consent.
- Live visit timeline; appointment pass with QR code and calendar file.
- Packages with remaining balance; each booking takes one draw from the oldest active package.
- Clinic portal: overview, appointments, live visits, patients, field staff, services, billing, reports, support and settings.
- Voice assistant that can check times and fill in the booking form.

## Structure

- React and TypeScript with Vite; website, patient app and portal in one application.
- Supabase with row-level security; staff changes go through role-checked functions with audit entries and rate limits.
- Visit status via Realtime with polling as a fallback.
- Playwright tests for workflows, layout in two browser engines and phone installation.

## Status and limits

- Private preview with sample data, not yet a live service.
- Payment is a demo; real payment, email sending and calendar sync are not built yet.
- Privacy pages written with US health-data rules in mind, not certified and not yet legally reviewed.
- Client name and code are not published.

## Key files

- `src/app/BookingWizard.tsx`: The four booking steps.
- `src/app/LiveVisit.tsx`: Timeline of the live visit.
- `src/app/portal/`: The ten clinic portal sections.
- `supabase/migrations/`: Schema, row-level security and functions.
- `tests/`: Playwright tests.

## Sources

Described from the repository's private project overview on 8 December 2026. Screens from the private preview with sample data. The code is not public.

- [Portfolio: Patient app and clinic portal](https://atakan-24.github.io/)

## Images and demos

- [Patient app: live visit with the phlebotomist on the way.](../assets/clinic/c-1.jpg)
- [Booking: choose date and time.](../assets/clinic/c-2.jpg)
- [Appointment pass with QR code.](../assets/clinic/c-3.jpg)
- [Clinic portal on the phone with sample data.](../assets/clinic/c-4.jpg)
- [Clinic reports in Spanish, dark mode.](../assets/clinic/c-5.jpg)
