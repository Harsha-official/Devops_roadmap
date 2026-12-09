import type { Project } from '../types'

const gh = (q: string) => `https://github.com/search?q=${encodeURIComponent(q)}&type=repositories`

export const intermediateProjects: Project[] = [
  {
    id: 'github-actions-pipeline',
    title: 'CI/CD Pipeline using GitHub Actions',
    level: 'Intermediate',
    problem:
      'Every change is tested and released manually. Build a pipeline that validates pull requests and publishes a container image on merge.',
    technologies: ['GitHub Actions', 'Docker', 'GitHub Container Registry', 'pytest'],
    prerequisites: ['Git workflows', 'Docker basics', 'A testable application'],
    flow: ['Pull request', 'Lint & test', 'Build image', 'Push image', 'Deploy', 'Verify'],
    steps: [
      'Add lint and test jobs that run on pull requests with dependency caching.',
      'Build and tag a container image on merge to the main branch.',
      'Authenticate to a registry using repository secrets or OIDC.',
      'Add a deployment job gated by an environment approval.',
      'Add a smoke test and upload pipeline artifacts.',
      'Keep the workflow reusable and documented.',
    ],
    expectedOutput:
      'A green pipeline on every pull request and an automated image release on merge.',
    testing: [
      'Open a failing pull request and confirm the pipeline blocks it.',
      'Verify the published image digest matches the build output.',
      'Re-run the deployment job and confirm idempotency.',
    ],
    deployment: ['Promote the image through staging to production with approval gates.'],
    githubSearch: gh('github actions docker ci cd pipeline'),
    skills: ['GitHub Actions', 'Secrets', 'Artifacts', 'Deployment gating'],
  },
  {
    id: 'jenkins-deployment',
    title: 'Jenkins Automated Deployment Pipeline',
    level: 'Intermediate',
    problem:
      'A legacy team needs a Jenkins pipeline that builds, tests and deploys an application to a remote server without manual steps.',
    technologies: ['Jenkins', 'Docker', 'SSH', 'Groovy', 'systemd'],
    prerequisites: ['Jenkins fundamentals', 'A target Linux server'],
    flow: ['Webhook', 'Jenkinsfile', 'Build', 'Test', 'Publish', 'Deploy', 'Smoke test'],
    steps: [
      'Run Jenkins locally or on a small VM with an agent.',
      'Write a declarative Jenkinsfile with build, test and deploy stages.',
      'Store credentials in Jenkins and use them without printing secrets.',
      'Publish the artifact and deploy it to the target host over SSH.',
      'Add health checks and rollback on failed deployment.',
      'Archive build logs and test reports.',
    ],
    expectedOutput:
      'A Jenkins pipeline that turns a commit into a verified deployment and can roll back on failure.',
    testing: [
      'Trigger the pipeline via webhook and verify every stage.',
      'Break the deployment step and confirm rollback executes.',
      'Rotate credentials and confirm the pipeline still works.',
    ],
    deployment: ['Document how to promote builds between staging and production.'],
    githubSearch: gh('jenkins declarative pipeline deploy ssh'),
    skills: ['Jenkins pipelines', 'Credential handling', 'Deployment automation', 'Rollback'],
  },
  {
    id: 'docker-aws-ec2',
    title: 'Deploy a Containerized Application on AWS EC2',
    level: 'Intermediate',
    problem:
      'Move a locally running container to a real cloud server with secure networking, persistent operation and basic observability.',
    technologies: ['AWS EC2', 'Docker', 'Security Groups', 'IAM', 'CloudWatch'],
    prerequisites: ['AWS account', 'Docker Compose', 'Basic IAM'],
    flow: ['EC2 instance', 'IAM role', 'Security group', 'Docker install', 'Compose up', 'Alarm'],
    steps: [
      'Launch an EC2 instance in a public subnet with a least-privilege role.',
      'Restrict security groups to the ports the application needs.',
      'Install Docker and deploy the application with Compose.',
      'Configure restart policies and a reverse proxy.',
      'Send logs and metrics to CloudWatch and create an alarm.',
      'Write a runbook for restart and recovery.',
    ],
    expectedOutput:
      'A containerised application running on EC2 with restricted access, restart resilience and an alarm.',
    testing: [
      'Stop and start the instance and verify the app returns automatically.',
      'Confirm only intended ports are reachable from the internet.',
      'Trigger the CloudWatch alarm intentionally.',
    ],
    deployment: ['Build a repeatable user-data script or AMI for redeployment.'],
    githubSearch: gh('docker compose aws ec2 deployment'),
    skills: ['EC2', 'Security groups', 'Docker Compose', 'CloudWatch'],
  },
  {
    id: 'terraform-aws-infra',
    title: 'Terraform AWS Infrastructure Provisioning',
    level: 'Intermediate',
    problem:
      'Cloud resources were created by hand and cannot be reproduced. Codify a small AWS environment that can be planned, applied and destroyed safely.',
    technologies: ['Terraform', 'AWS', 'S3', 'VPC', 'EC2'],
    prerequisites: ['AWS fundamentals', 'Terraform basics'],
    flow: ['Config', 'Init', 'Plan', 'Apply', 'Verify', 'Destroy'],
    steps: [
      'Create a Terraform project with pinned provider versions.',
      'Define a VPC, public subnet, route table and internet gateway.',
      'Launch an EC2 instance with a security group and user data.',
      'Use variables and outputs, and store state remotely with locking.',
      'Run fmt, validate and plan before every apply.',
      'Document the workflow and destroy the stack when finished.',
    ],
    expectedOutput:
      'A reproducible AWS environment managed entirely by Terraform with remote state.',
    testing: [
      'Run plan with no changes and confirm an empty diff.',
      'Change one variable and verify only expected resources change.',
      'Destroy and recreate the stack successfully.',
    ],
    deployment: ['Add a CI job that posts the plan to pull requests for review.'],
    githubSearch: gh('terraform aws vpc ec2 module'),
    skills: ['Terraform', 'Remote state', 'AWS networking', 'Plan review'],
  },
  {
    id: 'ansible-server-config',
    title: 'Ansible Automated Server Configuration',
    level: 'Intermediate',
    problem:
      'Servers are configured by following a wiki, which produces drift and mistakes. Replace it with idempotent Ansible automation.',
    technologies: ['Ansible', 'Jinja2', 'SSH', 'systemd', 'nginx'],
    prerequisites: ['Ansible basics', 'One or more Linux hosts'],
    flow: ['Inventory', 'Playbook', 'Roles', 'Templates', 'Apply', 'Verify'],
    steps: [
      'Create an inventory with groups for web and database hosts.',
      'Write roles for packages, users, firewall and service configuration.',
      'Render nginx and application config from Jinja2 templates.',
      'Use handlers and Vault for secrets and service restarts.',
      'Run the playbook twice to prove idempotency.',
      'Add a verification task or smoke test.',
    ],
    expectedOutput:
      'An idempotent Ansible codebase that configures a fleet consistently and safely.',
    testing: [
      'Run the playbook twice and confirm the second run reports no changes.',
      'Introduce drift manually and confirm the next run corrects it.',
      'Run ansible-lint and fix findings.',
    ],
    deployment: ['Apply to a staging inventory first, then promote the same roles.'],
    githubSearch: gh('ansible roles nginx server configuration'),
    skills: ['Ansible roles', 'Idempotency', 'Templating', 'Vault'],
  },
  {
    id: 'kubernetes-deployment',
    title: 'Kubernetes Application Deployment',
    level: 'Intermediate',
    problem:
      'Container images exist but there is no repeatable way to run them with configuration, health checks and external access.',
    technologies: ['Kubernetes', 'kubectl', 'Helm', 'Ingress', 'ConfigMaps'],
    prerequisites: ['Container fundamentals', 'A local or cloud cluster'],
    flow: ['Manifests', 'Config', 'Deployment', 'Service', 'Ingress', 'Probes'],
    steps: [
      'Create a namespace and ConfigMap/Secret for application configuration.',
      'Write a Deployment with resource requests and readiness/liveness probes.',
      'Expose the workload with a Service and an Ingress rule.',
      'Add persistent storage if the application needs it.',
      'Package the manifests as a Helm chart with environment values.',
      'Scale and roll back the deployment to prove operational control.',
    ],
    expectedOutput:
      'An application that deploys from manifests or Helm, scales, survives pod failures and is reachable through Ingress.',
    testing: [
      'Delete a Pod and confirm the Deployment recreates it.',
      'Run kubectl rollout undo and verify the previous version returns.',
      'Check probe behaviour by pointing readiness at a failing path.',
    ],
    deployment: ['Install the chart into a second namespace with overridden values.'],
    githubSearch: gh('kubernetes deployment helm chart ingress'),
    skills: ['Deployments', 'Services', 'Ingress', 'Helm', 'Probes'],
  },
  {
    id: 'prometheus-grafana',
    title: 'Prometheus and Grafana Monitoring Setup',
    level: 'Intermediate',
    problem:
      'A service runs without dashboards or actionable alerts. Add metrics, visualisation and alerts that an on-call engineer can trust.',
    technologies: ['Prometheus', 'Grafana', 'Node Exporter', 'Alertmanager', 'Docker Compose'],
    prerequisites: ['Monitoring fundamentals', 'Docker basics'],
    flow: ['Exporters', 'Prometheus scrape', 'PromQL', 'Dashboard', 'Alert rule', 'Alertmanager'],
    steps: [
      'Deploy Prometheus, Node Exporter and Grafana with Compose.',
      'Scrape application and host metrics and verify targets are up.',
      'Write PromQL queries for traffic, errors, latency and saturation.',
      'Build a dashboard with health, trend and incident views.',
      'Create alert rules for symptoms with sensible thresholds and for-durations.',
      'Route alerts through Alertmanager to a test receiver.',
    ],
    expectedOutput:
      'A working monitoring stack with a useful dashboard and an alert that fires and resolves correctly.',
    testing: [
      'Stop an exporter and confirm the up metric and alert behave correctly.',
      'Generate load and verify dashboard panels respond.',
      'Send a test alert and inspect grouping and routing.',
    ],
    deployment: ['Version the configuration and document how to add a new target.'],
    githubSearch: gh('prometheus grafana alertmanager docker compose'),
    skills: ['Prometheus', 'PromQL', 'Grafana', 'Alerting'],
  },
]
