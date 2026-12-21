# 🏠 KAAMKAAJ — Household Help, On Demand.

<h3 align="center">Your Home. Your Needs. Help When You Need It.</h3>

<p align="center">
  <strong>Think Rapido, but for everyday household chores.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-Personal%20Project-16A34A?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Under%20Development-orange?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Launch-26%20January%202027-2563EB?style=for-the-badge" />
</p>

<p align="center">
  <a href="#-about-kaamkaaj">About</a> •
  <a href="#-the-problem">Problem</a> •
  <a href="#-how-it-works">How It Works</a> •
  <a href="#-key-features">Features</a> •
  <a href="#-technology-stack">Tech Stack</a> •
  <a href="https://kaamkaaj-app.vercel.app/?utm_source=chatgpt.com">Live Demo</a>
</p>

---

## 🌟 About KaamKaaj

**KaamKaaj** is a household service booking platform designed to make everyday domestic chores easier, faster, and more accessible.

Finding someone to help with household work shouldn't require endless phone calls, searching through contacts, or waiting for days.

KaamKaaj introduces an **instant-booking experience** that connects customers with nearby workers who can take up household service requests.

Whether it's cleaning, sweeping, mopping, dishwashing, or other everyday household chores, KaamKaaj aims to bring convenience right to your doorstep.

Our idea is simple:

**Open. Book. Get Help.**

No unnecessary complications. Just a simpler way to manage household chores.

## 💡 The Problem

In many residential areas, finding reliable help for everyday household chores can still be inconvenient.

Some common challenges include:

- Difficulty finding available household workers.
- Dependence on personal contacts and word-of-mouth recommendations.
- Lack of a convenient platform for immediate service requests.
- Limited visibility into worker availability.
- Difficulty connecting local workers with potential customers.

We believe there is an opportunity to make this process more accessible through technology.

## 🚀 The Solution

KaamKaaj aims to bridge this gap through a simple, location-oriented, instant-booking platform.

Instead of customers having to search for workers, the platform allows them to submit a service request and enables nearby workers to receive, review, and respond to those requests.

**Two portals. One platform. A simpler household-service experience.**

### 👤 Customer Portal
A dedicated experience for customers to:
- Create an account and log in.
- Explore available household services.
- View service packages and pricing.
- Submit instant service requests.
- Provide their service location.
- Track booking status.
- Access their profile and booking history.

### 🧹 Worker Portal
A dedicated experience for household workers to:
- Register and manage their accounts.
- Access a personalized worker dashboard.
- Receive nearby service requests.
- View customer details and service locations.
- Check request distance and potential earnings.
- Accept or reject incoming requests.
- Manage ongoing and completed services.

## ⚡ How It Works

The platform follows a simple request-and-accept workflow.

**Step 1 — Select a Service**

Customers choose the household chore they need help with.

**Step 2 — Submit a Request**

They select the relevant package, provide their location, and submit the request.

**Step 3 — Nearby Workers Get Notified**

Available workers can view incoming service requests through their worker portal.

**Step 4 — Accept or Reject**

Workers review the request details and decide whether to accept it.

**Step 5 — Service Begins**

Once accepted, the customer and worker are connected through the booking workflow.

**Step 6 — Completion**

The service moves through its relevant booking statuses until completion.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| ⚡ Instant Booking | Request household services without lengthy booking procedures. |
| 📍 Location-Based Requests | Connect customers with workers in nearby areas. |
| 👥 Dual Portals | Separate experiences for customers and workers. |
| 🔔 Request Management | Workers can review, accept, or reject incoming requests. |
| 📊 Booking Dashboard | Manage service requests and booking history. |
| 💰 Transparent Pricing | Display service packages and their associated prices. |
| 📱 Responsive Interface | Designed with accessibility across devices in mind. |

## 🛠️ Technology Stack

KaamKaaj is being developed using web technologies and a Python-based backend.

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | FastAPI (Python) |
| API | FastAPI |
| Database | PostgreSQL (Supabase) |
| Version Control | Git & GitHub |
| Application Deployment | Vercel Functions |

## 🗄️ Backend Setup

The FastAPI backend and PostgreSQL migration are in `Hussain/`. The first
backend startup applies any unapplied SQL migrations automatically. Configure
`DATABASE_URL` with the PostgreSQL connection string in your local environment
or hosting provider's secret settings; never commit it to the repository.

To run the API locally from the repository root:

```powershell
py -m pip install -r requirements.txt
$env:DATABASE_URL = "<your-private-postgresql-connection-string>"
py -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The API and frontend are served from the same origin when using this local
server. Check `http://127.0.0.1:8000/health` for API health.

### Vercel deployment

Import this repository into Vercel with the repository root as the project
root. Vercel detects the root `requirements.txt` and `main.py` FastAPI
entrypoint, and serves the frontend through the same app; no separate API
origin or rewrite configuration is needed. Add `DATABASE_URL` in the Vercel
project's Environment Variables before deploying. Use the private PostgreSQL
connection string for the Supabase project, keep it out of Git, and redeploy
after changing it. The Vercel runtime sets secure-cookie behavior
automatically. The first app startup checks and applies any migration not
already recorded in `schema_migrations`.

## 🎯 Our Initial Target Audience

KaamKaaj is initially focused on residential communities and neighbourhoods where convenient access to household services can make a meaningful difference.

Our initial target areas in Bengaluru include:

- Vidyaranyapura
- Yelahanka
- Mathikere

The idea is to start locally, understand the needs of residential communities, and gradually expand the platform's reach.

## 🗺️ Project Roadmap

- [x] Define the household-service platform concept.
- [x] Establish separate customer and worker experiences.
- [x] Develop the initial customer portal.
- [x] Begin development of the worker portal.
- [x] Rebuild the backend and API with PostgreSQL support.
- [x] Apply the initial production PostgreSQL migration.
- [ ] Deploy the Vercel app and test the live booking workflow.
- [ ] Test the platform with users and workers.
- [ ] Prepare for the initial launch.
- [ ] Expand service availability across more neighbourhoods.

## 🔮 Project Vision

We envision KaamKaaj becoming a convenient digital platform for accessing everyday household services.

What starts as a neighbourhood-focused initiative could eventually grow into a larger ecosystem connecting households with local service providers.

Our focus is not just on making household chores easier for customers, but also on creating more accessible opportunities for local workers.

**Convenience for households. Opportunities for workers.**

## 📅 Launch Announcement

<p align="center">
  <h2 align="center">26 JANUARY 2027 🇮🇳</h2>
  <p align="center"><strong>Something helpful is coming to your neighbourhood.</strong></p>
</p>

KaamKaaj is currently being developed as a personal project.

However, anyone interested in exploring the platform, trying it out after launch, or sharing feedback is more than welcome!

## 👨‍💻 About the Developer

Built as an independent personal project with the goal of exploring how technology can solve everyday problems.

This project is an opportunity to learn, experiment, build, and turn an idea into something that can create real-world value.

**Made with ❤️ and a lot of code.**

---

<p align="center">
  <strong>KAAMKAAJ</strong>
  <br/>
  Making Everyday Household Work Easier.
  <br/><br/>
  ⭐ If you find this project interesting, consider giving the repository a star!
</p>
