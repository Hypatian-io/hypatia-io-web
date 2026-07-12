# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```

---

## ☸️ Homelab Kubernetes Deployment Guide

This section describes the correct sequence to deploy the React + Vite frontend application onto your homelab Kubernetes cluster using **Traefik** for ingress and SSL termination.

### Prerequisites
* `kubectl` configured with cluster access.
* `helm` (v3+) installed.
* MetalLB running inside the cluster.

---

### Deployment Sequence

#### 1. Deploy and Configure MetalLB
Deploy the native MetalLB operator and apply IP Address Pools with L2 Advertisements:
```bash
# 1. Deploy MetalLB native manifest
kubectl apply -f https://raw.githubusercontent.com/metallb/metallb/main/config/manifests/metallb-native.yaml

# 2. Configure address pool and L2 advertisements
kubectl apply -f kube/metallb-config.yaml
```

#### 2. Create TLS Secret
Deploy your SSL TLS certificate secret to the `default` namespace so Traefik can secure incoming connections:
```bash
kubectl apply -f kube/cert-secret.yaml -n default
```

#### 3. Install Traefik Ingress Controller
Add the official Traefik helm repository, update cache, and deploy the controller with our LoadBalancer configurations:
```bash
# Add Helm repo
helm repo add traefik https://traefik.github.io/charts
helm repo update

# Install Traefik in dedicated namespace
helm install traefik traefik/traefik -n traefik --create-namespace -f kube/traefik-values.yaml
```
*Note: Verify that the LoadBalancer IP is bound correctly by running `kubectl get svc -n traefik`.*

#### 4. Deploy Frontend Workloads
Deploy the frontend React app pod deployment and its backend ClusterIP service:
```bash
kubectl apply -f kube/deployment.yaml -n default
kubectl apply -f kube/service.yaml -n default
```

#### 5. Configure Routing (Middlewares & Ingress)
Apply the global SSL redirection middleware and bind Traefik ingress rules to route traffic from your domains:
```bash
# Create SSL Redirect Middleware
kubectl apply -f kube/traefik-middlewares.yaml -n default

# Create Ingress Resource
kubectl apply -f kube/traefik-ingress.yaml -n default
```
Your application will now be accessible at `https://hypatian.io` and `https://www.hypatian.io` with automatic SSL termination.

