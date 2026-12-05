# ISHEEF – Women's Safety, GBV Reporting & Support Platform

**ISHEEF** is a women-centered digital platform designed to help women and girls recognize gender-based violence (GBV), access information, report incidents, and find pathways to support.

Developed for the **Biruh-Enat Women’s Tech Innovation Hackathon 2026**, ISHEEF focuses on making support more accessible, inclusive, and survivor-centered.

Our goal is to bridge the gap between experiencing violence and knowing where, how, and when to seek help.

## The Problem

Many women experience different forms of abuse without recognizing that what they are experiencing is gender-based violence. Harmful behaviors can become normalized, especially within relationships and marriages.

At the same time:
- Many women do not know where or how to report abuse.
- Some survivors lack access to smartphones or reliable internet.
- Fear, stigma, social pressure, and lack of information can prevent women from seeking help.
- Support services and information can be difficult to find.
- Young girls may not have access to personal phones or trusted communication channels.

## Our Solution

ISHEEF brings awareness, reporting, and support pathways together in one accessible platform.

Rather than focusing only on reporting incidents, ISHEEF also emphasizes education, early recognition, accessibility, and connections to support services.

## Key Features

### 1. GBV Reporting
- A structured reporting interface.
- Different categories of gender-based violence.
- Options to provide incident information.
- A survivor-centered approach to reporting.
- Designed with privacy and informed consent in mind.

### 2. Learn and Awareness
- Educational content about different forms of abuse.
- Information to help women recognize unhealthy and harmful behaviors.
- Awareness resources designed for different audiences.
- Multilingual content in English, Afaan Oromo, and Amharic.
- A foundation for future awareness campaigns through social media, television, and radio.

### 3. Support and Referrals
- A dedicated support section.
- Information about different support needs.
- Referral pathways designed to connect survivors with appropriate service providers.
- A service-provider interface concept for managing referrals and support activities.

### 4. Quick Emergency Assistance
- An emergency assistance interface.
- Optional location capture through browser geolocation after user permission.
- Basic information and emergency details.
- Ability to prepare and copy or share an emergency message.

**Note:** The current demo does not automatically transmit emergency alerts or location information to emergency services.

### 5. USSD Accessibility
A USSD interface concept designed to make essential information and reporting pathways accessible to people who may not have smartphones or internet access.

A real USSD deployment will require telecom integration and an approved service code.

### 6. Service Provider Dashboard
A dashboard concept for authorized support organizations, including:
- Overview and statistics.
- Referral management.
- Case management.
- Appointment management.
- Organization information.
- Reports.

### 7. Administration Dashboard
An administrative interface concept for overseeing platform activities and managing relevant system information.

### 8. Multilingual Experience
The platform supports three languages:
- English
- Afaan Oromo
- Amharic

## What Makes ISHEEF Different?

- **Beyond reporting:** We focus on awareness, prevention, reporting, and access to support.
- **Survivor-centered:** We prioritize dignity, privacy, consent, and safer access to assistance.
- **Accessible:** We consider women with limited internet access and those without smartphones.
- **Community awareness:** We envision extending education beyond the platform through social media, television, and radio.
- **Connected support:** We aim to create pathways between survivors and appropriate support organizations.

## Technology Stack

| Area | Technology |
|---|---|
| Frontend | Next.js |
| Framework | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Routing | Next.js App Router |
| Architecture | Feature-based components |
| Planned database | PostgreSQL / Supabase |

## Project Structure

The frontend follows a feature-based architecture to keep components, data, and types organized.

```text
apps/
├── web/
│   ├── app/
│   │   ├── about/
│   │   ├── admin/
│   │   ├── emergency/
│   │   ├── learn/
│   │   ├── report/
│   │   ├── service-provider/
│   │   ├── signin/
│   │   ├── support/
│   │   └── ussd/
│   │
│   └── src/
│       ├── components/
│       ├── features/
│       ├── i18n/
│       ├── lib/
│       └── types/
│
└── api/
    └── (backend development)
```

## Current Development Status

ISHEEF is currently presented as a frontend-focused demonstration.

Implemented demonstration areas include:
- Main landing page and navigation.
- Multilingual interface.
- Learning and awareness section.
- GBV reporting interface.
- Support section.
- Quick emergency interface.
- USSD experience concept.
- Admin dashboard interface.
- Service-provider dashboard interface.

Backend integration, secure data storage, real authentication, verified provider onboarding, telecom integration, and live referral workflows require further development and validation before production deployment.

## Our Vision

We envision a future where every woman and girl can recognize violence, understand her rights, access reliable information, and find a safer pathway to support.

**ISHEEF — Every Woman Deserves Safety, Dignity, and Support.**

---

*Built with purpose for the Biruh-Enat Women’s Tech Innovation Hackathon 2026.*
