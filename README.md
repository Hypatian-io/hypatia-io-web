# Hypatian Systems LLC (`hypatian.io`)

Official frontend web application for **Hypatian Systems LLC** — a cybersecurity capabilities provider specializing in **Cyber Defense**, **Penetration Testing (SAST + DAST)**, **Application Security Audits**, and **Incident Response / Computer Forensics**, alongside embedded Hypatian Systems Research publications and the authenticated Client Portal.

- **Website:** [https://www.hypatian.io](https://www.hypatian.io)
- **Research Blog:** [https://blog.hypatian.io](https://blog.hypatian.io)
- **Direct Contact / Custom Quotes:** [saad@hypatian.io](mailto:saad@hypatian.io)

---

## Site Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Landing page: cybersecurity hero, 4 core capabilities, fixed-scope pentest pricing, embedded Cyber Defense research blog showcase, and custom quote CTA |
| `/services` | Full capability breakdown (Cyber Defense with embedded Coraza WAF & OpenSearch SIEM post, Penetration Testing, Security Audits, Incident Response & Forensics) + 4-phase workflow |
| `/pricing` | Fixed-scope Penetration Testing & Application Security Audit pricing (`$1,500` Seed/MVP, `$2,500` Early Startup, `$7,500` Growth/Scale, `$14k+` Enterprise), scope sizing matrix, and downloadable brochure PDF (`/hypatian-security-audit-pricing-brochure.pdf`) |
| `/research` (`/blog`) | Embedded live `blog.hypatian.io` reader showcasing Coraza WAF v3, OpenSearch SIEM & Security Analytics, telemetry gallery, and systems research series |
| `/about` | Engineering-first cybersecurity principles and published defense research links |
| `/contact` | Direct `saad@hypatian.io` contact and interactive quote email draft builder for pentests and custom capabilities |
| `/login`, `/register`, `/profile`, `/corporate`, `/forgot-password`, `/reset-password` | Authenticated Client & Admin Portal |

---

## Local Development & Build

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # TypeScript check (tsc -b) + production bundle into dist/
npm run lint     # Run ESLint
```

---

## Homelab Kubernetes Deployment Guide

This application is built as a multi-stage Node 22 + Nginx Alpine container and deployed to Kubernetes behind Traefik (with Coraza v3 WAF ingress protection) and a Fluent Bit Nginx log sidecar.

### Build, Push & Rollout

```bash
aws ecr get-login-password --region us-east-1 \
  | docker login --username AWS --password-stdin 259901990843.dkr.ecr.us-east-1.amazonaws.com

docker build -t 259901990843.dkr.ecr.us-east-1.amazonaws.com/hypatian-io-web:latest .
docker push 259901990843.dkr.ecr.us-east-1.amazonaws.com/hypatian-io-web:latest

kubectl rollout restart deployment/hypatian-web -n default
kubectl rollout status deployment/hypatian-web -n default
```

### Initial Cluster Manifests

```bash
kubectl apply -f kube/deployment.yaml -n default
kubectl apply -f kube/traefik-middlewares.yaml -n default
kubectl apply -f kube/traefik-ingress.yaml -n default
```
