export interface SupplementaryVideo {
  label: string
  url: string
  note?: string
  match?: string[]
}

export interface MilestoneLearningVideos {
  playlist: SupplementaryVideo
  videos: SupplementaryVideo[]
}

export const curatedLearningVideos: Record<string, MilestoneLearningVideos> = {
  linux: {
    playlist: {
      label: 'Linux Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvIBIRWcReRV-m2kgIW6V6gr',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Fundamentals of Linux — run Linux using Docker',
        url: 'https://www.youtube.com/watch?v=SCS51FDPKgQ',
        match: ['operating systems', 'linux distributions', 'linux installation', 'virtual machines'],
      },
      {
        label: 'Linux folder structure explained',
        url: 'https://www.youtube.com/watch?v=3WbDexOsVXw',
        match: ['file system hierarchy', 'file and directory management'],
      },
      {
        label: 'Linux file permissions management',
        url: 'https://www.youtube.com/watch?v=kqTgHRKeb04',
        match: ['file permissions'],
      },
      {
        label: 'User management, file management and vi shortcuts',
        url: 'https://www.youtube.com/watch?v=WNQU9QFK80M',
        match: ['users and groups', 'file and directory management', 'environment variables'],
      },
      {
        label: 'Process, networking and disk management',
        url: 'https://www.youtube.com/watch?v=H9DAWegYpag',
        match: ['process management', 'disk management', 'system monitoring', 'package management'],
      },
      {
        label: '10 Linux commands every engineer should know',
        url: 'https://www.youtube.com/watch?v=RRkMxy1vGd4',
        match: ['terminal commands', 'ssh', 'systemd', 'cron', 'troubleshooting'],
      },
    ],
  },
  networking: {
    playlist: {
      label: 'Networking Fundamentals — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvKv4MFW35XRskZbQbrt6ep-',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Networking concepts are easy',
        url: 'https://www.youtube.com/watch?v=PhTn8RkF0F4',
        match: ['networking fundamentals', 'tcp/ip', 'ports and protocols', 'http and https', 'dns'],
      },
      {
        label: 'OSI model simplified',
        url: 'https://www.youtube.com/watch?v=lomiPKIXdEo',
        match: ['osi model'],
      },
      {
        label: 'Learn networking in 3 hours',
        url: 'https://www.youtube.com/watch?v=iSOfkw_YyOU',
        match: [
          'ip addressing',
          'ipv4',
          'ipv6',
          'subnetting',
          'mac addresses',
          'dhcp',
          'tcp and udp',
          'firewalls',
          'nat',
          'proxy',
          'load balancing',
          'vpn',
          'routing',
          'network troubleshooting',
          'traceroute',
        ],
      },
    ],
  },
  scripting: {
    playlist: {
      label: 'Python for DevOps — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvKwTyYNJCUwGPvql0TrsPgv',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Introduction to Python for DevOps',
        url: 'https://www.youtube.com/watch?v=AgikzDtqgIY',
        match: ['programming fundamentals', 'python basics'],
      },
      {
        label: 'Python data types and strings',
        url: 'https://www.youtube.com/watch?v=yPlC6Y3OpBM',
        match: ['variables and data types'],
      },
      {
        label: 'Python functions, modules and packages',
        url: 'https://www.youtube.com/watch?v=k4EJbGI80t4',
        match: ['functions'],
      },
      {
        label: 'Python lists and tuples',
        url: 'https://www.youtube.com/watch?v=icU23NuF2RU',
        match: ['lists and dictionaries'],
      },
      {
        label: 'Python loops and DevOps use cases',
        url: 'https://www.youtube.com/watch?v=rTF7MhUFLBQ',
        match: ['loops'],
      },
      {
        label: 'Python dictionaries and real-world use cases',
        url: 'https://www.youtube.com/watch?v=HvNU4dupQkg',
        match: ['dictionaries', 'json and yaml'],
      },
      {
        label: 'Python file operations',
        url: 'https://www.youtube.com/watch?v=EtBlvubz8sU',
        match: ['file handling'],
      },
      {
        label: 'Python exception handling in practice',
        url: 'https://www.youtube.com/watch?v=cpgOgRxZ0r8',
        match: ['exception handling'],
      },
      {
        label: 'Boto3 beginner to advanced guide',
        url: 'https://www.youtube.com/watch?v=3ExnySHBO6k',
        match: ['python automation', 'working with apis'],
      },
      {
        label: 'Shell Scripting for DevOps — full playlist',
        url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvIZ7u-gtpX_bozrspUbTQ1S',
        note: 'Abhishek Veeramalla · optional playlist',
        match: ['bash scripting', 'shell variables', 'conditional statements in bash', 'loops and functions', 'command-line arguments', 'exit codes', 'automation scripts', 'scheduling scripts'],
      },
      {
        label: 'Shell Scripting Zero to Hero — part 1',
        url: 'https://www.youtube.com/watch?v=zsajhz2_50g',
        match: ['bash scripting', 'shell variables', 'conditional statements in bash'],
      },
      {
        label: 'Shell Scripting Zero to Hero — part 2',
        url: 'https://www.youtube.com/watch?v=CyQtk9f646Q',
        match: ['loops and functions', 'command-line arguments', 'exit codes', 'automation scripts', 'scheduling scripts'],
      },
    ],
  },
  git: {
    playlist: {
      label: 'DevOps Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvIKMhk8WhzN1pYoJ1YU8Csa',
      note: 'Abhishek Veeramalla · includes Git and GitHub sessions',
    },
    videos: [
      {
        label: 'Git and GitHub fundamentals',
        url: 'https://www.youtube.com/watch?v=fIMySI_gZJU',
        match: ['version control', 'git installation', 'git configuration', 'repositories', 'git init', 'add and commit', 'status and log', 'github'],
      },
      {
        label: 'Git branching strategy with a real-world example',
        url: 'https://www.youtube.com/watch?v=MCyvYT8FS5w',
        match: ['branching', 'merging', 'pull requests', 'git workflows', 'branch protection'],
      },
      {
        label: 'Git commands and interview questions',
        url: 'https://www.youtube.com/watch?v=mT6qrAx14O4',
        match: ['rebasing', 'merge conflicts', 'git stash', 'reset and revert', 'code reviews', 'tags and releases'],
      },
    ],
  },
  cicd: {
    playlist: {
      label: 'CI/CD Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvLUH6ww022l7OZGakJYP9WY',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'What is CI/CD and how does it work?',
        url: 'https://www.youtube.com/watch?v=CmVxoNkkACQ',
        match: ['introduction to ci/cd', 'continuous integration', 'continuous delivery', 'continuous deployment', 'pipeline architecture'],
      },
      {
        label: 'Jenkins Zero to Hero with live projects',
        url: 'https://www.youtube.com/watch?v=zZfhAXfBvVA',
        match: ['jenkins architecture', 'jenkins pipelines', 'jenkins agents', 'pipeline stages', 'build automation'],
      },
      {
        label: 'GitHub Actions with three projects',
        url: 'https://www.youtube.com/watch?v=K3RqgDPCjYs',
        match: ['github actions', 'workflow yaml'],
      },
      {
        label: 'GitHub Actions self-hosted runners',
        url: 'https://www.youtube.com/watch?v=Rb2pUKdmdYo',
        match: ['pipeline triggers', 'environment variables', 'secrets management'],
      },
      {
        label: 'GitLab CI/CD end-to-end pipeline',
        url: 'https://www.youtube.com/watch?v=8NYAHkTuQdc',
        match: ['gitlab ci/cd'],
      },
      {
        label: 'Jenkins shared libraries',
        url: 'https://www.youtube.com/watch?v=BLQ0PDjgN8w',
        match: ['artifact management', 'pipeline architecture'],
      },
      {
        label: 'Ultimate Jenkins end-to-end pipeline',
        url: 'https://www.youtube.com/watch?v=jNPGo6A4VHc',
        match: ['pipeline stages', 'automated testing', 'build automation'],
      },
      {
        label: 'CI/CD deployment strategies and rollbacks',
        url: 'https://www.youtube.com/watch?v=WUra9ugnVhs',
        match: ['deployment strategies', 'rollback strategies', 'pipeline troubleshooting'],
      },
    ],
  },
  docker: {
    playlist: {
      label: 'Docker Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvLjb0vTD9BXLOwwLD_GWCmC',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Introduction to containers',
        url: 'https://www.youtube.com/watch?v=7JZP345yVjw',
        match: ['virtual machines versus containers', 'container architecture'],
      },
      {
        label: 'Docker Zero to Hero — part 1',
        url: 'https://www.youtube.com/watch?v=wodLpta-hoQ',
        match: ['docker installation', 'docker engine', 'docker images', 'docker containers', 'dockerfile', 'docker run', 'container lifecycle', 'docker hub'],
      },
      {
        label: 'Multi-stage Docker builds and distroless images',
        url: 'https://www.youtube.com/watch?v=yyJrZgoNal0',
        match: ['image layers', 'docker build', 'multi-stage builds', 'container optimization'],
      },
      {
        label: 'Docker volumes and bind mounts',
        url: 'https://www.youtube.com/watch?v=r_LgmqejAkA',
        match: ['volumes', 'bind mounts'],
      },
      {
        label: 'Docker networking: bridge, host and overlay',
        url: 'https://www.youtube.com/watch?v=xrUGEoUpa3s',
        match: ['container networking'],
      },
      {
        label: 'Docker Compose beginner guide',
        url: 'https://www.youtube.com/watch?v=eYzIPGHxnQo',
        match: ['docker compose'],
      },
      {
        label: 'Docker interview questions and troubleshooting',
        url: 'https://www.youtube.com/watch?v=I6ZBUEc4LrU',
        match: ['container troubleshooting', 'container security', 'docker registries'],
      },
      {
        label: 'Everything about containers and Docker',
        url: 'https://www.youtube.com/watch?v=3F1ZOkqK7Ww',
        match: ['private registries', 'container lifecycle'],
      },
    ],
  },
  kubernetes: {
    playlist: {
      label: 'Kubernetes Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvJdsW6A0jCz_3VaANuFMLpc',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Introduction to Kubernetes',
        url: 'https://www.youtube.com/watch?v=dfxrdoEQe00',
        match: ['introduction to container orchestration'],
      },
      {
        label: 'Kubernetes architecture explained with examples',
        url: 'https://www.youtube.com/watch?v=gywke3XiNC0',
        match: ['kubernetes architecture', 'control plane', 'worker nodes', 'api server', 'scheduler', 'controller manager', 'etcd'],
      },
      {
        label: 'Install Kubernetes with Minikube',
        url: 'https://www.youtube.com/watch?v=Ttp0c-SX1Pc',
        match: ['cluster administration'],
      },
      {
        label: 'Kubernetes pods — deploy your first app',
        url: 'https://www.youtube.com/watch?v=-rDT9m1RKSA',
        match: ['pods'],
      },
      {
        label: 'Kubernetes deployments and ReplicaSets',
        url: 'https://www.youtube.com/watch?v=lVKLkyuRWCY',
        match: ['deployments', 'replicasets'],
      },
      {
        label: 'Kubernetes services, discovery and load balancing',
        url: 'https://www.youtube.com/watch?v=xY6Ic7Igzck',
        match: ['services', 'labels and selectors', 'kubernetes networking'],
      },
      {
        label: 'Kubernetes services deep dive',
        url: 'https://www.youtube.com/watch?v=fCX8O7GA_lY',
        match: ['services', 'kubernetes networking'],
      },
      {
        label: 'Kubernetes Ingress with TLS',
        url: 'https://www.youtube.com/watch?v=3YTU4EPjEh4',
        match: ['ingress'],
      },
      {
        label: 'Kubernetes RBAC with a real cluster',
        url: 'https://www.youtube.com/watch?v=1slRgW2IzJY',
        match: ['rbac', 'kubernetes security'],
      },
      {
        label: 'Custom resources and custom controllers',
        url: 'https://www.youtube.com/watch?v=alGEPSQxbLg',
        match: ['custom resources', 'custom controller'],
      },
      {
        label: 'ConfigMaps and Secrets in practice',
        url: 'https://www.youtube.com/watch?v=f-DqMTxs5z8',
        match: ['configmaps', 'secrets'],
      },
      {
        label: 'Kubernetes monitoring with Prometheus and Grafana',
        url: 'https://www.youtube.com/watch?v=EeiYpnBHnhY',
        match: ['kubernetes monitoring', 'container monitoring'],
      },
      {
        label: 'Common Kubernetes production challenges',
        url: 'https://www.youtube.com/watch?v=VytIsTdmgr4',
        match: ['kubernetes troubleshooting', 'production troubleshooting'],
      },
      {
        label: 'Upgrade a Kubernetes cluster in production',
        url: 'https://www.youtube.com/watch?v=Cfznp8jRh7I',
        match: ['cluster administration', 'managed kubernetes'],
      },
      {
        label: 'Kubernetes deployment strategies with demos',
        url: 'https://www.youtube.com/watch?v=0QhUhrWGB9k',
        match: ['deployments', 'horizontal pod autoscaling'],
      },
      {
        label: 'Kubernetes troubleshooting: ImagePullBackOff',
        url: 'https://www.youtube.com/watch?v=vGab4v3RWEw',
        match: ['kubernetes troubleshooting', 'image'],
      },
      {
        label: 'Kubernetes troubleshooting: CrashLoopBackOff',
        url: 'https://www.youtube.com/watch?v=aEPIlQBWBGQ',
        match: ['kubernetes troubleshooting', 'probes'],
      },
      {
        label: 'Node selectors, affinity, taints and tolerations',
        url: 'https://www.youtube.com/watch?v=O61HDmGUBJM',
        match: ['resource requests and limits', 'scheduler'],
      },
      {
        label: 'StatefulSets and persistent volumes after migration',
        url: 'https://www.youtube.com/watch?v=uBhjymTV0ro',
        match: ['persistent volumes', 'persistent volume claims', 'storage classes'],
      },
      {
        label: 'Secure databases with Kubernetes Network Policies',
        url: 'https://www.youtube.com/watch?v=qvBHvD4oXMc',
        match: ['network policies', 'kubernetes networking'],
      },
      {
        label: 'Helm explained in one video',
        url: 'https://www.youtube.com/watch?v=7A5cH8iqgHU',
        match: ['helm'],
      },
      {
        label: 'Kubernetes Gateway API deep dive',
        url: 'https://www.youtube.com/watch?v=EG27AzlHolU',
        match: ['ingress', 'kubernetes networking'],
      },
    ],
  },
  aws: {
    playlist: {
      label: 'AWS Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvLNOxX0RfndiYSt1Le9azze',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Introduction to AWS and public cloud',
        url: 'https://www.youtube.com/watch?v=n6RWhajimZg',
        match: ['cloud computing fundamentals', 'iaas', 'paas', 'saas', 'global infrastructure', 'regions and availability zones'],
      },
      {
        label: 'AWS IAM deep dive with practicals',
        url: 'https://www.youtube.com/watch?v=mCLYcsJ0GXQ',
        match: ['iam'],
      },
      {
        label: 'AWS EC2 deep dive',
        url: 'https://www.youtube.com/watch?v=Dc0t4LDOySY',
        match: ['ec2', 'auto scaling'],
      },
      {
        label: 'AWS VPC explained',
        url: 'https://www.youtube.com/watch?v=P8g7Z4NYk3Q',
        match: ['vpc', 'subnets', 'route tables', 'internet gateways', 'nat gateways'],
      },
      {
        label: 'Security groups and network ACLs',
        url: 'https://www.youtube.com/watch?v=TtlKFgfN3PU',
        match: ['security groups', 'network acls'],
      },
      {
        label: 'Elastic Load Balancers: ALB, NLB and GWLB',
        url: 'https://www.youtube.com/watch?v=bCS9m5RVPyo',
        match: ['elastic load balancing'],
      },
      {
        label: 'Route 53 explained',
        url: 'https://www.youtube.com/watch?v=6BoTfTtNsGU',
        match: ['route 53'],
      },
      {
        label: 'AWS S3 deep dive with demos',
        url: 'https://www.youtube.com/watch?v=DiWWPo2Qoso',
        match: ['s3'],
      },
      {
        label: 'AWS ECR and container registries',
        url: 'https://www.youtube.com/watch?v=-8_r28jJ6AM',
        match: ['ecr'],
      },
      {
        label: 'AWS ECS and container orchestration',
        url: 'https://www.youtube.com/watch?v=nnIFkEOzNp4',
        match: ['ecs'],
      },
      {
        label: 'Kubernetes end-to-end project on EKS',
        url: 'https://www.youtube.com/watch?v=RRCrY12VY_s',
        match: ['eks'],
      },
      {
        label: 'AWS Lambda and serverless',
        url: 'https://www.youtube.com/watch?v=5fTtmeCpSRw',
        match: ['lambda'],
      },
      {
        label: 'AWS CloudWatch deep dive',
        url: 'https://www.youtube.com/watch?v=u4XngwbY-O0',
        match: ['cloudwatch'],
      },
      {
        label: 'Secret management on AWS',
        url: 'https://www.youtube.com/watch?v=FllcHYsBm78',
        match: ['secrets manager', 'certificate manager'],
      },
      {
        label: 'AWS Config and compliance',
        url: 'https://www.youtube.com/watch?v=ig1KxKgN8ls',
        match: ['config', 'cloudtrail', 'systems manager', 'cloud security'],
      },
      {
        label: 'AWS cost optimisation best practices',
        url: 'https://www.youtube.com/watch?v=Ka08OEr7Mls',
        match: ['cost management'],
      },
    ],
  },
  terraform: {
    playlist: {
      label: 'Terraform Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvI0O4PeKVV1-yJoX2AqIWuf',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Getting started with Terraform',
        url: 'https://www.youtube.com/watch?v=fgp-t5SqQmM',
        match: ['infrastructure as code fundamentals', 'declarative versus imperative', 'terraform architecture', 'terraform installation'],
      },
      {
        label: 'Providers, variables and conditions',
        url: 'https://www.youtube.com/watch?v=w-iMDg5fh20',
        match: ['providers', 'resources', 'data sources', 'variables', 'outputs', 'local values', 'configuration files'],
      },
      {
        label: 'Terraform modules',
        url: 'https://www.youtube.com/watch?v=xBWmBPVTums',
        match: ['terraform modules'],
      },
      {
        label: 'Terraform state, remote backend and locking',
        url: 'https://www.youtube.com/watch?v=UhNpn7lVRBY',
        match: ['state files', 'remote state', 'state locking'],
      },
      {
        label: 'Common Terraform tasks used in real projects',
        url: 'https://www.youtube.com/watch?v=JEDp4orr_K8',
        match: ['terraform init', 'terraform plan', 'terraform apply', 'terraform destroy', 'provisioners', 'dynamic blocks'],
      },
      {
        label: 'Terraform workspaces demo',
        url: 'https://www.youtube.com/watch?v=5NJfIsMldA8',
        match: ['workspaces'],
      },
      {
        label: 'Terraform and Vault secrets management',
        url: 'https://www.youtube.com/watch?v=sIkRK33AY50',
        match: ['terraform with kubernetes', 'best practices'],
      },
      {
        label: 'Terraform in one video',
        url: 'https://www.youtube.com/watch?v=dX-sbUs9Sk0',
        match: ['terraform testing'],
      },
      {
        label: 'Terraform with AWS project',
        url: 'https://www.youtube.com/watch?v=Koabqyopqns',
        match: ['terraform with aws'],
      },
      {
        label: 'Create an EKS cluster with VPC using Terraform',
        url: 'https://www.youtube.com/watch?v=_BTpd2oYafM',
        match: ['terraform with kubernetes'],
      },
      {
        label: 'Terraform and Ansible end-to-end demo',
        url: 'https://www.youtube.com/watch?v=DQUUi87AEtM',
        match: ['infrastructure provisioning', 'configuration automation'],
      },
      {
        label: 'Terraform interview scenarios',
        url: 'https://www.youtube.com/watch?v=-4IMy5ihiiU',
        match: ['best practices', 'terraform testing'],
      },
    ],
  },
  ansible: {
    playlist: {
      label: 'Ansible Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvLxd5nmtmORCmhD5jkrNbuE',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Introduction to Ansible',
        url: 'https://www.youtube.com/watch?v=O4i5Wh5JvyM',
        match: ['configuration management fundamentals', 'ansible architecture', 'control nodes', 'managed nodes'],
      },
      {
        label: 'Passwordless authentication, inventory and ad-hoc commands',
        url: 'https://www.youtube.com/watch?v=ogLi-Tn-80A',
        match: ['inventory', 'ad-hoc commands', 'ssh connectivity'],
      },
      {
        label: 'Write your first Ansible playbook',
        url: 'https://www.youtube.com/watch?v=lQqFN1Bt0UQ',
        match: ['playbooks', 'tasks', 'modules', 'templates', 'jinja2'],
      },
      {
        label: 'Ansible roles in 30 minutes',
        url: 'https://www.youtube.com/watch?v=lxPvbD6_lTs',
        match: ['roles', 'handlers'],
      },
      {
        label: 'Ansible Galaxy tutorial',
        url: 'https://www.youtube.com/watch?v=p9ShQ3FbU9U',
        match: ['ansible galaxy'],
      },
      {
        label: 'Ansible variables, facts and Vault with AWS',
        url: 'https://www.youtube.com/watch?v=caBAwButY64',
        match: ['variables', 'facts', 'conditionals', 'loops', 'ansible with aws'],
      },
      {
        label: 'Ansible project for beginners',
        url: 'https://www.youtube.com/watch?v=nFI-tSelNQw',
        match: ['infrastructure provisioning', 'configuration automation'],
      },
      {
        label: 'Error handling in Ansible playbooks',
        url: 'https://www.youtube.com/watch?v=esuBL4NgN58',
        match: ['troubleshooting', 'conditionals'],
      },
      {
        label: 'Secure Ansible playbooks with Vault',
        url: 'https://www.youtube.com/watch?v=qoezEf6Mwzw',
        match: ['ansible vault'],
      },
    ],
  },
  monitoring: {
    playlist: {
      label: 'Observability Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvJUIfwmmVDoPYqXXUNbdBmb',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Fundamentals of observability',
        url: 'https://www.youtube.com/watch?v=otY2_M_pTmU',
        match: ['monitoring fundamentals', 'observability fundamentals', 'monitoring architecture'],
      },
      {
        label: 'Metrics, monitoring and Prometheus basics',
        url: 'https://www.youtube.com/watch?v=OfoQMJJSnUs',
        match: ['metrics', 'monitoring architecture', 'prometheus'],
      },
      {
        label: 'Prometheus hands-on demonstration',
        url: 'https://www.youtube.com/watch?v=2IfyyteAc5g',
        match: ['prometheus', 'prometheus exporters', 'promql', 'node exporter'],
      },
      {
        label: 'Custom metrics, scraping and alerts',
        url: 'https://www.youtube.com/watch?v=uEFwvEw9H9E',
        match: ['alertmanager', 'alert rules', 'application monitoring', 'incident alerting'],
      },
      {
        label: 'Logging with the EFK stack',
        url: 'https://www.youtube.com/watch?v=HGTBANm0VY4',
        match: ['logs', 'log aggregation', 'elk', 'elastic stack'],
      },
      {
        label: 'Distributed tracing with Jaeger',
        url: 'https://www.youtube.com/watch?v=U9qInvWTe9w',
        match: ['distributed tracing', 'trace sampling'],
      },
      {
        label: 'End-to-end observability project',
        url: 'https://www.youtube.com/watch?v=w2pnBa7eAbI',
        match: ['performance monitoring', 'application monitoring'],
      },
      {
        label: 'Learn observability in five hours',
        url: 'https://www.youtube.com/watch?v=cYAE0ZhT43c',
        match: ['opentelemetry', 'monitoring architecture', 'distributed tracing'],
      },
      {
        label: 'Kubernetes monitoring with Prometheus and Grafana',
        url: 'https://www.youtube.com/watch?v=EeiYpnBHnhY',
        match: ['kubernetes monitoring', 'container monitoring', 'grafana', 'dashboards'],
      },
      {
        label: 'PagerDuty and incident alerting',
        url: 'https://www.youtube.com/watch?v=0J9xglafVuI',
        match: ['incident alerting', 'alertmanager'],
      },
    ],
  },
  devsecops: {
    playlist: {
      label: 'DevSecOps Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvLRR_KPxSKCJMf2qDNKrGd-',
      note: 'Abhishek Veeramalla · free course',
    },
    videos: [
      {
        label: 'Introduction to DevSecOps and automated security reports',
        url: 'https://www.youtube.com/watch?v=Th7_WCIMjEo',
        match: ['devsecops fundamentals', 'security throughout the ci/cd lifecycle', 'secure coding practices'],
      },
      {
        label: 'DevSecOps for Git and GitHub',
        url: 'https://www.youtube.com/watch?v=Gd-AiV--LHs',
        match: ['secret detection', 'secure coding practices'],
      },
      {
        label: 'SAST, DAST and SCA explained',
        url: 'https://www.youtube.com/watch?v=dLmFDlyR8Zo',
        match: ['sast', 'dast', 'dependency scanning', 'owasp fundamentals', 'sonarqube'],
      },
      {
        label: 'Securing containers',
        url: 'https://www.youtube.com/watch?v=bsfKtGbmTgk',
        match: ['container image scanning', 'trivy'],
      },
      {
        label: 'Kubernetes security: RBAC, policies and secrets',
        url: 'https://www.youtube.com/watch?v=o7-H8QWUPqI',
        match: ['kubernetes security', 'rbac', 'network policies', 'secrets management', 'hashicorp vault'],
      },
      {
        label: 'DevSecOps for Terraform',
        url: 'https://www.youtube.com/watch?v=7xl4hY-W6Ts',
        match: ['policy as code', 'software supply chain security', 'image signing'],
      },
      {
        label: 'Ultimate end-to-end DevSecOps project',
        url: 'https://www.youtube.com/watch?v=fuiTqI3noTo',
        match: ['secure deployment pipelines', 'security throughout the ci/cd lifecycle'],
      },
      {
        label: 'GitOps and Argo CD crash course',
        url: 'https://www.youtube.com/watch?v=eqiqQN1CCmM',
        match: ['gitops fundamentals'],
      },
      {
        label: 'Argo CD architecture and GitOps tools',
        url: 'https://www.youtube.com/watch?v=lR120HCErLI',
        match: ['argo cd', 'declarative deployments', 'continuous reconciliation', 'flux cd'],
      },
      {
        label: 'Argo CD hands-on',
        url: 'https://www.youtube.com/watch?v=ZgJQG475oME',
        match: ['argo cd', 'declarative deployments'],
      },
      {
        label: 'Multi-cluster deployment with GitOps',
        url: 'https://www.youtube.com/watch?v=QhDnXsmSnfk',
        match: ['continuous reconciliation', 'secure deployment pipelines'],
      },
    ],
  },
  sre: {
    playlist: {
      label: 'Observability Zero to Hero — full playlist',
      url: 'https://www.youtube.com/playlist?list=PLdpzxOOAlwvJUIfwmmVDoPYqXXUNbdBmb',
      note: 'Abhishek Veeramalla · reliability and observability foundations',
    },
    videos: [
      {
        label: 'SRE roadmap',
        url: 'https://www.youtube.com/watch?v=Nv38sTXSpaU',
        match: ['introduction to site reliability engineering', 'reliability engineering'],
      },
      {
        label: 'DevOps engineer vs SRE vs platform engineer',
        url: 'https://www.youtube.com/watch?v=IDzQUSaUdM0',
        match: ['introduction to site reliability engineering', 'production troubleshooting'],
      },
      {
        label: 'SLA vs SLO vs SLI',
        url: 'https://www.youtube.com/watch?v=GfEl_jMJxzU',
        match: ['sli', 'slo', 'sla', 'error budgets', 'availability'],
      },
      {
        label: 'Metrics, monitoring and Prometheus',
        url: 'https://www.youtube.com/watch?v=OfoQMJJSnUs',
        match: ['performance optimization', 'capacity planning'],
      },
      {
        label: 'Incident alerting and PagerDuty',
        url: 'https://www.youtube.com/watch?v=0J9xglafVuI',
        match: ['incident management', 'on-call practices', 'incident alerting'],
      },
      {
        label: 'Common production challenges',
        url: 'https://www.youtube.com/watch?v=VytIsTdmgr4',
        match: ['production troubleshooting', 'system resilience', 'root cause analysis', 'postmortems'],
      },
      {
        label: 'Upgrade a Kubernetes cluster in production',
        url: 'https://www.youtube.com/watch?v=Cfznp8jRh7I',
        match: ['fault tolerance', 'high availability', 'disaster recovery'],
      },
      {
        label: 'Kubernetes deployment strategies',
        url: 'https://www.youtube.com/watch?v=0QhUhrWGB9k',
        match: ['scalability', 'high availability', 'fault tolerance'],
      },
      {
        label: 'Learn observability in five hours',
        url: 'https://www.youtube.com/watch?v=cYAE0ZhT43c',
        match: ['performance optimization', 'production troubleshooting'],
      },
      {
        label: 'Reduce Kubernetes cluster cost',
        url: 'https://www.youtube.com/watch?v=9DoJ0ethiTQ',
        match: ['infrastructure cost optimization', 'capacity planning'],
      },
      {
        label: 'Reduce AWS billing',
        url: 'https://www.youtube.com/watch?v=Ka08OEr7Mls',
        match: ['infrastructure cost optimization'],
      },
    ],
  },
}
