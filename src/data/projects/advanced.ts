import type { Project } from '../types'

const gh = (q: string) => `https://github.com/search?q=${encodeURIComponent(q)}&type=repositories`

export const advancedProjects: Project[] = [
  {
    id: 'eks-terraform',
    title: 'Complete AWS EKS Infrastructure using Terraform',
    level: 'Advanced',
    problem:
      'Provision a production-shaped Kubernetes platform on AWS with networking, node groups, IAM and add-ons, entirely from code.',
    technologies: ['Terraform', 'AWS EKS', 'VPC', 'IAM', 'IRSA', 'Helm'],
    prerequisites: ['Strong Terraform', 'AWS networking', 'Kubernetes fundamentals'],
    flow: ['VPC', 'EKS control plane', 'Node groups', 'IRSA roles', 'Add-ons', 'Workload test'],
    steps: [
      'Design a multi-AZ VPC with public and private subnets and NAT egress.',
      'Provision an EKS cluster with managed node groups across zones.',
      'Configure IAM roles for service accounts and least-privilege policies.',
      'Install core add-ons such as ingress, metrics server and autoscaling.',
      'Deploy a sample workload and verify scheduling and ingress.',
      'Add remote state, locking and plan review in CI.',
    ],
    expectedOutput:
      'A reproducible multi-AZ EKS platform managed by Terraform with workloads running and externally reachable.',
    testing: [
      'Destroy and recreate the environment and compare the plan.',
      'Terminate a node and confirm workloads reschedule.',
      'Verify IRSA-scoped permissions with a test service account.',
    ],
    deployment: ['Create separate workspaces for staging and production with shared modules.'],
    githubSearch: gh('terraform aws eks complete infrastructure'),
    skills: ['EKS', 'Terraform modules', 'IRSA', 'Multi-AZ design', 'Kubernetes add-ons'],
  },
  {
    id: 'jenkins-kubernetes-cicd',
    title: 'End-to-End CI/CD Pipeline with Jenkins and Kubernetes',
    level: 'Advanced',
    problem:
      'Deliver an application from commit to Kubernetes with automated testing, image publishing and safe, repeatable deployments.',
    technologies: ['Jenkins', 'Kubernetes', 'Docker', 'Helm', 'Trivy', 'GitHub'],
    prerequisites: ['Jenkins pipelines', 'Kubernetes', 'Container registries'],
    flow: ['Commit', 'Jenkins', 'Test & scan', 'Build image', 'Push', 'Helm deploy', 'Verify'],
    steps: [
      'Create a Jenkins pipeline triggered by webhooks.',
      'Run tests and fail fast on quality issues.',
      'Scan the image and publish a signed or digest-pinned artifact.',
      'Deploy with Helm using environment-specific values.',
      'Run smoke tests against the deployed release.',
      'Automate rollback when post-deploy checks fail.',
    ],
    expectedOutput:
      'A pipeline that deploys a versioned application to Kubernetes with tests, scanning and rollback.',
    testing: [
      'Introduce a failing test and confirm deployment stops.',
      'Deploy a broken image and verify rollback.',
      'Confirm the live image digest matches the artifact.',
    ],
    deployment: ['Use Jenkins environments and approvals for staging to production.'],
    githubSearch: gh('jenkins kubernetes cicd helm pipeline'),
    skills: ['Jenkins', 'Helm deployments', 'Smoke testing', 'Rollback automation'],
  },
  {
    id: 'gitops-argo',
    title: 'GitOps Deployment using Argo CD',
    level: 'Advanced',
    problem:
      'Manual kubectl changes cause drift and no audit trail. Make Git the only source of truth and reconcile the cluster automatically.',
    technologies: ['Argo CD', 'Kubernetes', 'Helm', 'Kustomize', 'GitHub'],
    prerequisites: ['Kubernetes', 'Git workflows', 'Helm or Kustomize'],
    flow: ['App repo', 'Config repo', 'Argo CD', 'Cluster sync', 'Drift detect', 'Self-heal'],
    steps: [
      'Separate application source from deployment configuration repositories.',
      'Install Argo CD and register the configuration repository.',
      'Define an Application pointing to an environment directory.',
      'Enable automated sync with pruning and self-healing.',
      'Change an image tag in Git and observe the rollout.',
      'Manually drift the cluster and verify reconciliation.',
    ],
    expectedOutput:
      'A cluster whose state is continuously reconciled from Git, with visible sync status and drift correction.',
    testing: [
      'Delete a managed resource and confirm Argo CD recreates it.',
      'Change a manifest in Git and verify a rollout.',
      'Confirm an out-of-band kubectl change is reverted.',
    ],
    deployment: ['Use separate applications or overlays for staging and production.'],
    githubSearch: gh('argocd gitops kubernetes deployment'),
    skills: ['Argo CD', 'GitOps', 'Kustomize', 'Drift remediation'],
  },
  {
    id: 'devsecops-pipeline',
    title: 'DevSecOps Pipeline using Trivy and SonarQube',
    level: 'Advanced',
    problem:
      'Security checks happen late, if at all. Build a pipeline that finds code, dependency and image issues before they reach production.',
    technologies: ['GitHub Actions', 'Trivy', 'SonarQube', 'OWASP', 'SBOM'],
    prerequisites: ['CI/CD', 'Container security', 'Basic AppSec'],
    flow: ['Commit', 'SAST', 'Dependency scan', 'Build image', 'Image scan', 'SBOM', 'Gate'],
    steps: [
      'Add SonarQube analysis with a defined quality gate.',
      'Run dependency scanning and fail on high-severity findings.',
      'Build the image and scan it with Trivy for CVEs and misconfigurations.',
      'Generate an SBOM and attach it to the build.',
      'Enforce policy so critical findings block promotion.',
      'Document exception handling with owners and expiry.',
    ],
    expectedOutput:
      'A pipeline with visible security gates, SBOM artifacts and a documented exception process.',
    testing: [
      'Introduce a vulnerable dependency and confirm the gate fails.',
      'Pin a patched image and confirm the scan passes.',
      'Review the SBOM and verify it contains expected packages.',
    ],
    deployment: ['Promote only signed, scanned artifacts to the production environment.'],
    githubSearch: gh('devsecops trivy sonarqube pipeline'),
    skills: ['SAST', 'Container scanning', 'SBOM', 'Security gates'],
  },
  {
    id: 'monitoring-platform',
    title: 'Complete Monitoring and Alerting Platform',
    level: 'Advanced',
    problem:
      'Multiple teams need shared observability with meaningful alerts, dashboards and on-call routing rather than a pile of noisy checks.',
    technologies: ['Prometheus', 'Grafana', 'Alertmanager', 'Loki', 'OpenTelemetry', 'Kubernetes'],
    prerequisites: ['Prometheus', 'Kubernetes', 'Grafana'],
    flow: ['Instrument', 'Scrape metrics', 'Collect logs', 'Traces', 'Dashboards', 'Alerts', 'On-call'],
    steps: [
      'Instrument services with OpenTelemetry and expose metrics.',
      'Deploy Prometheus with service discovery for cluster workloads.',
      'Ship logs to Loki and correlate them with dashboards.',
      'Build service dashboards for health, latency and saturation.',
      'Write symptom-based alerts with runbook links.',
      'Route alerts through Alertmanager with on-call escalation.',
    ],
    expectedOutput:
      'A shared observability platform with correlated metrics, logs, traces, dashboards and routed alerts.',
    testing: [
      'Inject latency and confirm dashboards and alerts respond.',
      'Silence an alert and verify notifications stop.',
      'Follow a trace from a dashboard to a specific request.',
    ],
    deployment: ['Version dashboards and alert rules in Git and deploy them as code.'],
    githubSearch: gh('prometheus loki grafana observability stack kubernetes'),
    skills: ['Observability', 'Alert routing', 'Dashboards as code', 'OpenTelemetry'],
  },
  {
    id: 'highly-available-infra',
    title: 'Highly Available Cloud Infrastructure',
    level: 'Advanced',
    problem:
      'A single-zone deployment caused a full outage. Redesign the platform to survive zone failure and recover from data loss.',
    technologies: ['AWS', 'Terraform', 'Multi-AZ', 'Load Balancing', 'RDS', 'Backup'],
    prerequisites: ['AWS', 'Terraform', 'Networking'],
    flow: ['Multi-AZ network', 'Load balancer', 'App fleet', 'Managed database', 'Backups', 'Failover test'],
    steps: [
      'Provision VPC subnets across at least three availability zones.',
      'Place application instances or containers behind a load balancer.',
      'Use a managed multi-AZ database with automated backups.',
      'Configure health checks, autoscaling and graceful draining.',
      'Document and test a zone-failure scenario.',
      'Verify restore from backup into a separate environment.',
    ],
    expectedOutput:
      'An environment that continues serving through a zone failure and can restore its data from backup.',
    testing: [
      'Simulate loss of one AZ and measure impact.',
      'Fail over the database and confirm application recovery.',
      'Restore a backup and validate data integrity.',
    ],
    deployment: ['Use staging to rehearse failover before changing production.'],
    githubSearch: gh('aws highly available multi az terraform'),
    skills: ['High availability', 'Multi-AZ', 'Disaster recovery', 'Failover testing'],
  },
  {
    id: 'automated-provisioning',
    title: 'Automated Infrastructure Provisioning and Configuration Management',
    level: 'Advanced',
    problem:
      'Provisioning and configuration live in separate manual steps. Combine Terraform and Ansible into one repeatable workflow.',
    technologies: ['Terraform', 'Ansible', 'AWS', 'Dynamic Inventory', 'systemd'],
    prerequisites: ['Terraform', 'Ansible', 'Linux administration'],
    flow: ['Terraform apply', 'Dynamic inventory', 'Ansible configure', 'Verify', 'Re-run', 'Destroy'],
    steps: [
      'Provision networking and instances with Terraform.',
      'Output instance details and feed them into an Ansible dynamic inventory.',
      'Configure packages, services, users and monitoring with roles.',
      'Add verification tasks and health checks after configuration.',
      'Prove idempotency by re-running the full workflow.',
      'Provide a safe teardown path.',
    ],
    expectedOutput:
      'One workflow that provisions infrastructure, configures it correctly and can be re-run safely.',
    testing: [
      'Re-run configuration and confirm no unexpected changes.',
      'Destroy one instance and reconcile the fleet.',
      'Run lint and validation for both tools.',
    ],
    deployment: ['Separate environment state and inventories, sharing the same modules and roles.'],
    githubSearch: gh('terraform ansible aws provisioning dynamic inventory'),
    skills: ['Terraform', 'Ansible', 'Dynamic inventory', 'Workflow orchestration'],
  },
]
