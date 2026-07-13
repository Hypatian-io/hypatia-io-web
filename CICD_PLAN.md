# CI/CD Implementation Plan: Hypatian Systems Web

This document outlines the design and implementation strategy to automate the compilation, containerization, ECR push, and Helm-based deployment of the `hypatian-io-web` frontend onto your local Kubernetes homelab cluster, specifically pinning execution to `kubeworker2`.

---

## 1. Pipeline Architecture

The workflow leverages GitHub Actions (or a local GitLab CI runner) for Continuous Integration, and Helm for Continuous Deployment directly into the homelab cluster.

```mermaid
graph TD
    Developer[Developer] -- Git Push --> GH[GitHub Repository]
    GH -- Triggers Workflow --> Runner[GitHub Actions / Local Runner]
    
    subgraph CI [Continuous Integration]
        Runner --> Lint[Lint & Typecheck]
        Runner --> Build[NPM Production Build]
        Runner --> Docker[Docker Image Build]
    end
    
    subgraph Registry [Container Registry]
        Docker -- Auth via AWS credentials --> ECR[AWS Elastic Container Registry]
    end
    
    subgraph CD [Continuous Deployment]
        Runner -- Helm Upgrade --> KubeAPI[Kubernetes Control Plane]
        KubeAPI --> Pods[Deploy Pods to kubeworker2]
    end
```

---

## 2. Helm Chart Structure

To make deployment standard and reproducible, we will define a local Helm chart under `kube/charts/hypatian-web/`.

### Directory Layout
```text
kube/charts/hypatian-web/
├── Chart.yaml
├── values.yaml
└── templates/
    ├── _helpers.tpl
    ├── deployment.yaml
    ├── service.yaml
    └── ingress.yaml
```

### Chart.yaml
```yaml
apiVersion: v2
name: hypatian-web
description: A Helm chart for deploying the Hypatian Systems LLC frontend React app
type: application
version: 1.0.0
appVersion: "latest"
```

### values.yaml
This configuration handles variables and ensures scheduling is restricted to `kubeworker2`.
```yaml
replicaCount: 1

image:
  repository: 259901990843.dkr.ecr.us-east-1.amazonaws.com/hypatian-io-web
  pullPolicy: Always
  tag: "latest"

imagePullSecrets:
  - name: ecr-registry-secret

service:
  type: ClusterIP
  port: 80

ingress:
  enabled: true
  className: "traefik"
  annotations:
    traefik.ingress.kubernetes.io/router.entrypoints: websecure
    traefik.ingress.kubernetes.io/router.tls: "true"
    traefik.ingress.kubernetes.io/router.middlewares: default-redirect-ssl@kubernetescrd
  hosts:
    - host: hypatian.io
      paths:
        - path: /
          pathType: Prefix
    - host: www.hypatian.io
      paths:
        - path: /
          pathType: Prefix
  tls:
    - secretName: hypatian-cert-secret
      hosts:
        - hypatian.io
        - www.hypatian.io

# Restrict scheduling strictly to kubeworker2
affinity:
  nodeAffinity:
    requiredDuringSchedulingIgnoredDuringExecution:
      nodeSelectorTerms:
        - matchExpressions:
            - key: kubernetes.io/hostname
              operator: In
              values:
                - kubeworker2

resources:
  limits:
    cpu: 200m
    memory: 256Mi
  requests:
    cpu: 50m
    memory: 64Mi
```

---

## 3. GitHub Actions CI/CD Workflow Template

Create a workflow file under `.github/workflows/deploy.yml`. 

> [!NOTE]
> Since this is a local homelab, the runner executing this workflow must have SSH or VPN access to the cluster's control plane (`kubeapi`), or use a self-hosted runner inside the local network.

```yaml
name: CI/CD Build and Deploy

on:
  push:
    branches:
      - main

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest # or self-hosted if deploying behind a home firewall

    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Lint and Typecheck
        run: |
          npm run lint
          npx tsc --noEmit

      - name: Build Application
        run: npm run build

      - name: Configure AWS Credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1

      - name: Log in to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2

      - name: Build and Push Docker Image
        run: |
          docker build -t 259901990843.dkr.ecr.us-east-1.amazonaws.com/hypatian-io-web:${{ github.sha }} -t 259901990843.dkr.ecr.us-east-1.amazonaws.com/hypatian-io-web:latest .
          docker push 259901990843.dkr.ecr.us-east-1.amazonaws.com/hypatian-io-web:${{ github.sha }}
          docker push 259901990843.dkr.ecr.us-east-1.amazonaws.com/hypatian-io-web:latest

      - name: Set up Kubeconfig
        run: |
          mkdir -p ~/.kube
          echo "${{ secrets.KUBECONFIG_DATA }}" | base64 --decode > ~/.kube/config
          chmod 600 ~/.kube/config

      - name: Setup Helm
        uses: azure/setup-helm@v4
        with:
          version: 'v3.12.0'

      - name: Deploy with Helm
        run: |
          helm upgrade --install hypatian-web ./kube/charts/hypatian-web \
            --namespace default \
            --set image.tag=${{ github.sha }} \
            --wait
```

---

## 4. Manual Deployment Reference Commands

For manual interventions or dry-runs inside the cluster terminal, use:

```bash
# 1. Lint the Helm chart for syntax errors
helm lint ./kube/charts/hypatian-web

# 2. Template dry-run to inspect YAML output
helm template hypatian-web ./kube/charts/hypatian-web --values ./kube/charts/hypatian-web/values.yaml

# 3. Apply/Upgrade deployment manually
helm upgrade --install hypatian-web ./kube/charts/hypatian-web \
  --namespace default \
  --values ./kube/charts/hypatian-web/values.yaml
```
