import type { Project } from '../types'

const gh = (q: string) => `https://github.com/search?q=${encodeURIComponent(q)}&type=repositories`

export const beginnerProjects: Project[] = [
  {
    id: 'linux-server-admin',
    title: 'Linux Server Administration',
    level: 'Beginner',
    problem:
      'You are given a fresh Linux VM with no hardening or operational setup. Turn it into a small, safe server that another engineer could operate.',
    technologies: ['Linux', 'SSH', 'systemd', 'ufw', 'cron', 'rsync'],
    prerequisites: ['Comfort with the Linux shell', 'Basic networking concepts'],
    flow: ['Fresh VM', 'Users & SSH keys', 'Firewall', 'Services', 'Backups', 'Runbook'],
    steps: [
      'Provision an Ubuntu VM locally or in a free cloud tier and create a non-root sudo user.',
      'Disable password SSH login and enable key-based authentication only.',
      'Configure ufw to allow SSH and one application port, then enable it.',
      'Create a systemd service for a small web app and enable it at boot.',
      'Add a cron job that writes a compressed backup and logs the result.',
      'Document every change, including rollback steps, in a runbook.',
    ],
    expectedOutput:
      'A hardened VM reachable by SSH key, running one managed service, with a verified backup and an accurate runbook.',
    testing: [
      'Confirm password logins fail while key logins succeed.',
      'Reboot the VM and verify the service and firewall return automatically.',
      'Restore a backup into a temporary directory and compare checksums.',
    ],
    deployment: ['Repeat the process from a script or checklist to prove reproducibility.'],
    githubSearch: gh('linux server hardening runbook'),
    skills: ['Server hardening', 'SSH key management', 'systemd', 'Backup verification'],
  },
  {
    id: 'bash-monitoring-script',
    title: 'Bash System Monitoring Script',
    level: 'Beginner',
    problem:
      'Operators need a lightweight script that reports CPU, memory and disk pressure with clear thresholds, without installing a full monitoring stack.',
    technologies: ['Bash', 'coreutils', 'cron', 'logger'],
    prerequisites: ['Shell scripting basics', 'Understanding of exit codes'],
    flow: ['Read metrics', 'Compare thresholds', 'Log results', 'Exit status', 'Cron schedule'],
    steps: [
      'Collect CPU load, memory usage and disk utilisation with standard tools.',
      'Define warning and critical thresholds as configurable variables.',
      'Write timestamped output to a log file and use the system logger.',
      'Exit with documented codes so schedulers and monitors can react.',
      'Schedule the script with cron and confirm it runs unattended.',
    ],
    expectedOutput:
      'A repeatable script that logs health information and returns non-zero when thresholds are breached.',
    testing: [
      'Force each threshold by lowering limits or generating load.',
      'Verify log formatting and correct exit codes in every branch.',
      'Run shellcheck and fix reported warnings.',
    ],
    deployment: ['Install to /usr/local/bin with a small config file and document usage.'],
    githubSearch: gh('bash system monitoring script'),
    skills: ['Bash', 'Defensive scripting', 'Logging', 'Cron automation'],
  },
  {
    id: 'python-automation',
    title: 'Python Automation Script',
    level: 'Beginner',
    problem:
      'A recurring manual task creates cleanup work and mistakes. Replace it with a safe Python script that can be understood and reused by the team.',
    technologies: ['Python', 'argparse', 'pathlib', 'logging', 'requests'],
    prerequisites: ['Python basics', 'File handling', 'Virtual environments'],
    flow: ['Parse args', 'Validate', 'Do work', 'Log', 'Report'],
    steps: [
      'Choose a real task such as archiving old logs or summarising an API.',
      'Accept input paths and options through argparse with validation.',
      'Add structured logging and a dry-run mode.',
      'Handle expected failures with clear, non-zero exits.',
      'Write a short README with examples and a sample config.',
    ],
    expectedOutput:
      'A documented CLI tool that performs the task repeatedly and safely, with useful logs.',
    testing: [
      'Add unit tests for parsing and core logic with pytest.',
      'Test with missing files, bad arguments and permission errors.',
      'Run a dry run and verify no files are modified.',
    ],
    deployment: ['Package in a virtual environment or small container and document the command.'],
    githubSearch: gh('python automation cli tool example'),
    skills: ['Python', 'CLI design', 'Error handling', 'Testing'],
  },
  {
    id: 'git-collaboration',
    title: 'Git and GitHub Collaboration Project',
    level: 'Beginner',
    problem:
      'Demonstrate that you can contribute to a shared repository using branches, pull requests, reviews and clean history.',
    technologies: ['Git', 'GitHub', 'Markdown'],
    prerequisites: ['Git installation', 'A GitHub account'],
    flow: ['Fork/Clone', 'Branch', 'Commit', 'Pull request', 'Review', 'Merge'],
    steps: [
      'Create or fork a small repository with a README and issue list.',
      'Create a feature branch for one focused change.',
      'Commit with clear messages and push the branch.',
      'Open a pull request that explains the change and how to test it.',
      'Review a change from a teammate and address feedback.',
      'Merge using the team strategy and delete the branch.',
    ],
    expectedOutput:
      'A merged pull request with review history and a repository that clearly documents its workflow.',
    testing: [
      'Confirm CI or manual checks pass before merge.',
      'Verify the change works from a fresh clone.',
    ],
    deployment: ['Tag a release and publish notes for the merged work.'],
    githubSearch: gh('github collaboration workflow template'),
    skills: ['Branching', 'Pull requests', 'Code review', 'Release tagging'],
  },
  {
    id: 'dockerize-python-app',
    title: 'Dockerize a Simple Python Application',
    level: 'Beginner',
    problem:
      'A Python application only runs on one developer laptop. Package it so it starts consistently anywhere with one command.',
    technologies: ['Python', 'Docker', 'Docker Compose'],
    prerequisites: ['Docker installed', 'A small Python app'],
    flow: ['Source', 'Dockerfile', 'Build', 'Run', 'Compose', 'Registry'],
    steps: [
      'Write a multi-stage Dockerfile using a slim runtime base.',
      'Create a non-root user and add a health check.',
      'Add a .dockerignore and keep the image context small.',
      'Run the image locally and verify the app responds.',
      'Add a Compose file and push the image to a registry.',
    ],
    expectedOutput:
      'A small, non-root container image of the application that runs identically locally and from a registry.',
    testing: [
      'Verify the container survives a restart and responds on the expected port.',
      'Scan the image for critical vulnerabilities.',
      'Compare image size before and after multi-stage optimisation.',
    ],
    deployment: ['Publish the image with a version tag and document the run command.'],
    githubSearch: gh('dockerize python flask app dockerfile'),
    skills: ['Dockerfile', 'Multi-stage builds', 'Image security', 'Registries'],
  },
]
