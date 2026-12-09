# Reconstruction scope

The public site was inspected through its rendered page content and stylesheet. The reconstruction keeps the original DOM structure, text, icon paths, image variants and responsive rules in editable React components.

Included: group landing; Computer Academy home/about/courses/six course details/news/verification/downloads/contact/enrollment; Abroad Study home/about/six destinations/four test-preparation pages/four language pages/news/downloads/contact/eligibility; all 16 Devineers pages and six service details.

Public data is a snapshot of the inspected website. Academy news and downloads were empty. Abroad Study downloads was a placeholder in the original; it remains a placeholder. The published Abroad Study notice and testimonial are included as observed. Read Notice did not produce a different public view during inspection, so no invented detail route was added.

The original repository, database, email integrations, authenticated administration, student records and private files were not recovered. A replacement local API receives new form requests. Eligibility requests require counselor review; no automatic admission or visa decision is made. Certificate verification requires imported authoritative records.

All working source images are bundled. Two original gallery URLs and two small favicon URLs returned 404; those original upstream URLs are retained rather than replacing them with different images. Maps, external social links and those unavailable source URLs still depend on third-party services.

Entrance-animation timing is not a recovered original implementation. The published CSS animation, hover rules and settled layouts are preserved; deterministic comparison pauses animation.

The updated project includes new section-specific admin dashboards and email OTP authentication at `/admin-ca/login`, `/admin-as/login`, and `/admin-pd/login`. Content changes persist locally and are applied to public pages. SMTP settings are supplied by the owner; development codes can be read in the server terminal. See `ADMIN.md`.
