import type { Project } from '../types'

const gh = (q: string) => `https://github.com/search?q=${encodeURIComponent(q)}&type=repositories`

export const capstoneProject: Project = {
  id: 'capstone',
  title: 'Production-Style DevOps Platform',
  level: 'Advanced',
  problem:
    'Build the complete lifecycle: a developer pushes code, a pipeline builds and secures it, infrastructure runs it on Kubernetes, and operations can observe and recover it. This capstone combines every milestone in the roadmap into one coherent platform.',
  technologies: [
    'GitHub',
    'GitHub Actions',
    'Docker',
    'Kubernetes',
    'AWS EKS',
    'Terraform',
    'Ansible',
    'Prometheus',
    'Grafana',
    'Argo CD',
    'Trivy',
  ],
  prerequisites: [
    'All 13 roadmap milestones at working proficiency',
    'A completed intermediate and advanced project in each major area',
  ],
  flow: [
    'Source',
    'CI: test & scan',
    'Image registry',
    'GitOps config',
    'Argo CD',
    'EKS',
    'Telemetry',
    'Alerts',
  ],
  steps: [
    'Provision the AWS foundation with Terraform: VPC, EKS, IAM and remote state.',
    'Use Ansible to configure any self-managed nodes or supporting hosts.',
    'Containerise the application with a non-root, multi-stage Dockerfile.',
    'Build a GitHub Actions pipeline that tests, scans with Trivy and publishes a signed image.',
    'Store the deployment configuration in Git and reconcile it with Argo CD.',
    'Deploy the application with Helm, including probes, autoscaling and resource limits.',
    'Instrument the app and cluster with Prometheus, Grafana and centralized logs.',
    'Create SLO-based alerts with runbook links and notification routing.',
    'Define SLIs, SLOs and an error budget, and document incident response.',
    'Run a failure drill: bad release, rollback, node loss and dependency outage.',
    'Publish an architecture diagram, runbooks, cost estimate and postmortem.',
  ],
  expectedOutput:
    'A public, documented platform repository where a commit flows through a secure pipeline to a monitored, self-healing Kubernetes environment on AWS, with evidence of failure drills and rollback.',
  testing: [
    'Open a pull request with a failing test and confirm the pipeline blocks it.',
    'Introduce a critical image vulnerability and confirm the security gate fails.',
    'Kill a pod and a node; verify self-healing and rescheduling.',
    'Deploy a broken version and demonstrate automated rollback.',
    'Fire an alert, follow the runbook and close the simulated incident.',
    'Measure latency during a load test and compare with SLO targets.',
  ],
  deployment: [
    'Use separate staging and production environments with approval gates.',
    'Promote immutable image digests rather than mutable tags.',
    'Keep all environment configuration in Git and reconcile continuously.',
  ],
  githubSearch: gh('devops capstone eks argocd terraform github actions'),
  skills: [
    'End-to-end platform engineering',
    'Secure CI/CD',
    'GitOps',
    'Infrastructure as Code',
    'Observability',
    'Production readiness',
  ],
}
