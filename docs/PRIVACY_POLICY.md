# BaalVikas — Privacy Policy (Nepal Launch Draft)

Aligned with Nepal's **Individual Privacy Act, 2075 (2018)**, **Individual Privacy Regulation, 2077 (2020)**, and **Act Relating to Children, 2075 (2018)**. *Review with a local legal advisor before commercial launch.*

## 1. Purpose & Data Minimization
BaalVikas collects only information necessary to operate Montessori education and parent-school communication:
- **Student records:** Name, age, class, attendance, daily care logs (meals, naps, mood), observations, and optional allergy/medical safety notes.
- **Parent/Guardian & Staff accounts:** Name, email, securely hashed password, and role (`ADMIN`, `TEACHER`, `PARENT`).
- **Financial records:** Fee invoices and payment records in NPR (`Rs.`).

## 2. Child Privacy & Zero Contact Sharing
- Parents **only** access their own linked child's records, attendance, fees, daily logs, and growth badges.
- **No public child rankings:** Parents never see peer leaderboards or other children's personal data.
- **In-app communication:** Parents, teachers, and admins communicate directly inside BaalVikas without sharing personal phone numbers or emails with other users.
- **No third-party ad tracking or data selling.**

## 3. Consent (Photos, CCTV & AI Assistant)
- Schools must obtain **explicit parental/guardian consent** before enabling classroom CCTV live view or capturing child photos.
- The optional AI assistant only queries the signed-in parent's linked child data and does not train external models on school records (confirm provider data terms before production).

## 4. Parent Rights (Access, Correction & Deletion)
Parents/guardians may request to:
1. Review personal data held about their child.
2. Correct inaccurate records via the school Administrator.
3. Request deletion of their child's account and non-statutory records (financial/tax records may be retained as required by Nepal law).

## 5. Security Safeguards
- Passwords hashed with `bcrypt`; JWT authentication enforced on REST APIs and WebSockets.
- Role-based access control (`ADMIN`, `TEACHER`, `PARENT`) enforced server-side.
- Rate limiting on authentication endpoints and strict input validation.

---

## नेपाली सारांश (Short Summary)
**बाळविकास (BaalVikas)** ले बालबालिका र अभिभावकको गोपनीयतालाई नेपालको **वैयक्तिक गोपनीयता ऐन, २०७५** र **बालबालिका सम्बन्धी ऐन, २०७५** अनुसार सुरक्षित राख्छ:
- अभिभावकले **आफ्नो बच्चाको** मात्र विवरण, हाजिरी, दैनिक लग, शुल्क (रू), र प्रगति हेर्न सक्छन्।
- इन-एप च्याटमा व्यक्तिगत फोन नम्बर वा इमेल अरूलाई देखाइँदैन।
- अभिभावकलाई आफ्नो बच्चाको विवरण हेर्न, सच्याउन र हटाउन अनुरोध गर्ने अधिकार छ।
