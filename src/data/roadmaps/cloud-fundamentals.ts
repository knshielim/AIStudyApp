import { defineRoadmap, r, t } from './build';

export const cloudFundamentals = defineRoadmap(
  {
    id: 'cloud-fundamentals',
    title: 'Cloud Fundamentals',
    description:
      'Understand how modern apps run in the cloud. Learn the core services, containers and automation that every developer benefits from knowing.',
    icon: 'cloud',
    color: '#f59e0b',
    category: 'Cloud & DevOps',
  },
  [
    {
      title: 'Foundations: Linux & Networking',
      description: 'The ground every cloud system stands on: servers, shells and networks.',
      topics: [
        t('Linux Command Line', 'Linux', 90, 'Navigate files, manage processes and edit configs from the shell.', 'Set up a Linux VM and write a script that backs up a folder daily.', [
          r('The Linux command line for beginners (Ubuntu)', 'https://ubuntu.com/tutorials/command-line-for-beginners', 'article'),
        ]),
        t('Networking Basics', 'Networking', 75, 'Learn IP addresses, ports, TCP vs UDP, and how packets travel.', 'Use ping, traceroute and curl to map how you reach a website.', [
          r('Cloudflare Learning Center', 'https://www.cloudflare.com/learning/', 'article'),
        ]),
        t('DNS & HTTP', 'Networking', 45, 'Understand how domain names resolve and how HTTP requests flow.', 'Use dig to trace the DNS records of three websites.', [
          r('Cloudflare: What is DNS?', 'https://www.cloudflare.com/learning/dns/what-is-dns/', 'article'),
          r('MDN: HTTP', 'https://developer.mozilla.org/en-US/docs/Web/HTTP'),
        ]),
        t('SSH & Keys', 'Linux', 30, 'Securely connect to remote machines with key-based authentication.', 'Generate an SSH key and use it to log into a VM without a password.', [
          r('GitHub: Connecting with SSH', 'https://docs.github.com/en/authentication/connecting-to-github-with-ssh'),
        ]),
      ],
    },
    {
      title: 'Cloud Concepts',
      description: 'Learn the vocabulary and mental models shared by every cloud provider.',
      topics: [
        t('What Is Cloud Computing?', 'Cloud', 45, 'Understand on-demand resources, elasticity and pay-as-you-go pricing.', 'Write a one-page comparison of running an app on-prem vs in the cloud.', [
          r('AWS: What is cloud computing?', 'https://aws.amazon.com/what-is-cloud-computing/', 'article'),
        ]),
        t('IaaS, PaaS, SaaS & Serverless', 'Cloud', 45, 'Compare service models and the responsibility each one shifts to the provider.', 'Classify ten services you use daily by their service model.', [
          r('Azure Fundamentals training', 'https://learn.microsoft.com/en-us/training/azure/', 'course'),
        ]),
        t('Regions, Zones & High Availability', 'Cloud', 45, 'Design for failure using regions and availability zones.', 'Sketch a two-zone architecture for a simple web app.', [
          r('AWS Getting Started', 'https://aws.amazon.com/getting-started/', 'course'),
        ]),
        t('Shared Responsibility & Pricing', 'Cloud', 45, 'Know what you secure vs the provider, and how to keep bills under control.', 'Set up a free-tier account with a billing alert at $5.', [
          r('AWS Free Tier', 'https://aws.amazon.com/free/'),
        ]),
      ],
    },
    {
      title: 'Core Cloud Services',
      description: 'Get hands-on with compute, storage, databases and identity.',
      topics: [
        t('Identity & Access Management', 'Cloud', 60, 'Create users, roles and least-privilege policies.', 'Create an IAM user with read-only S3 access and test it.', [
          r('AWS IAM docs', 'https://docs.aws.amazon.com/iam/'),
        ]),
        t('Virtual Machines', 'Cloud', 75, 'Launch, connect to and secure compute instances.', 'Launch a VM, install nginx and serve a static page.', [
          r('Amazon EC2 docs', 'https://docs.aws.amazon.com/ec2/'),
        ]),
        t('Object Storage', 'Cloud', 45, 'Store files in buckets with access policies and lifecycle rules.', 'Host a static website from a storage bucket.', [
          r('Amazon S3 docs', 'https://docs.aws.amazon.com/s3/'),
        ]),
        t('Managed Databases', 'Cloud', 60, 'Run relational and NoSQL databases without managing servers.', 'Provision a small managed Postgres and connect from your laptop.', [
          r('Google Cloud docs', 'https://cloud.google.com/docs'),
        ]),
        t('Virtual Networks', 'Networking', 60, 'Isolate resources with VPCs, subnets, security groups and routing.', 'Build a VPC with a public web subnet and a private database subnet.', [
          r('Amazon VPC docs', 'https://docs.aws.amazon.com/vpc/'),
        ]),
      ],
    },
    {
      title: 'Containers',
      description: 'Package apps consistently with Docker.',
      after: [0],
      topics: [
        t('Docker Fundamentals', 'Docker', 90, 'Understand images, containers, layers and registries.', 'Run nginx, Postgres and Redis containers locally.', [
          r('Docker: Get started', 'https://docs.docker.com/get-started/'),
        ]),
        t('Writing Dockerfiles', 'Docker', 60, 'Build small, secure images with multi-stage builds.', 'Containerise a small web app with a multi-stage Dockerfile under 150 MB.', [
          r('Docker: Get started', 'https://docs.docker.com/get-started/'),
        ]),
        t('Docker Compose', 'Docker', 45, 'Run multi-container apps with a single declarative file.', 'Compose an app, database and cache with health checks.', [
          r('Docker Compose docs', 'https://docs.docker.com/compose/'),
        ]),
      ],
    },
    {
      title: 'Serverless & Orchestration',
      description: 'Run code without servers and orchestrate containers at scale.',
      after: [2],
      topics: [
        t('Serverless Functions', 'Cloud', 60, 'Run event-driven code that scales to zero.', 'Build a function that resizes images uploaded to a bucket.', [
          r('AWS Lambda docs', 'https://docs.aws.amazon.com/lambda/'),
        ]),
        t('Kubernetes Basics', 'Kubernetes', 120, 'Learn pods, deployments, services and how clusters schedule work.', 'Complete the Kubernetes basics tutorial on a local cluster.', [
          r('Kubernetes Basics tutorial', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/', 'interactive'),
        ]),
        t('Managed Container Services', 'Cloud', 60, 'Deploy containers with managed platforms like Cloud Run, ECS or AKS.', 'Deploy your containerised app to a managed container service.', [
          r('Google Cloud docs', 'https://cloud.google.com/docs'),
        ]),
      ],
    },
    {
      title: 'Infrastructure as Code & CI/CD',
      description: 'Automate infrastructure and deployments so they are repeatable.',
      after: [3],
      topics: [
        t('Terraform Basics', 'DevOps', 90, 'Declare infrastructure in code and manage it with plan/apply.', 'Create a storage bucket and VM with Terraform, then destroy them.', [
          r('Terraform tutorials', 'https://developer.hashicorp.com/terraform/tutorials', 'course'),
        ]),
        t('CI/CD Pipelines', 'DevOps', 60, 'Automatically build, test and deploy on each change.', 'Write a GitHub Actions workflow that builds and pushes a Docker image.', [
          r('GitHub Actions docs', 'https://docs.github.com/en/actions'),
        ]),
        t('Secrets & Configuration', 'Security', 45, 'Store secrets safely and inject config per environment.', 'Move API keys from code into a secrets manager or CI secrets.', [
          r('OWASP Secrets Management Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html', 'article'),
        ]),
      ],
    },
    {
      title: 'Observability & Security',
      description: 'Keep systems healthy, visible and secure in production.',
      after: [4],
      topics: [
        t('Monitoring & Metrics', 'DevOps', 60, 'Collect metrics and set alerts on what matters to users.', 'Set up an uptime check and latency alert for a deployed app.', [
          r('Prometheus overview', 'https://prometheus.io/docs/introduction/overview/'),
        ]),
        t('Logging & Tracing', 'DevOps', 45, 'Centralise logs and trace requests across services.', 'Add structured logs and trace IDs to a two-service app.', [
          r('OpenTelemetry docs', 'https://opentelemetry.io/docs/'),
        ]),
        t('Cloud Security Basics', 'Security', 60, 'Apply least privilege, encryption and network controls.', 'Review your account against a security checklist and fix three findings.', [
          r('AWS Well-Architected', 'https://aws.amazon.com/architecture/well-architected/', 'article'),
        ]),
      ],
    },
    {
      title: 'Architecture & Certification',
      description: 'Put it all together and validate your knowledge.',
      topics: [
        t('Well-Architected Principles', 'Cloud', 60, 'Balance reliability, security, cost, performance and operations.', 'Review one of your deployments against the six pillars.', [
          r('AWS Well-Architected', 'https://aws.amazon.com/architecture/well-architected/', 'article'),
        ]),
        t('Entry-level Certification Prep', 'Cloud', 240, 'Prepare for a foundational exam like AWS Cloud Practitioner or AZ-900.', 'Take a practice exam and turn every miss into a flashcard.', [
          r('AWS Certified Cloud Practitioner', 'https://aws.amazon.com/certification/certified-cloud-practitioner/', 'course'),
          r('Microsoft Learn: Azure', 'https://learn.microsoft.com/en-us/training/azure/', 'course'),
        ]),
        t('Capstone: Deploy a Full Stack', 'Cloud', 240, 'Deploy an app with a database, CI/CD, IaC and monitoring.', 'Ship a containerised app with Terraform, a managed DB, CI and alerts.', [
          r('AWS Getting Started', 'https://aws.amazon.com/getting-started/', 'course'),
        ]),
      ],
    },
  ],
);
