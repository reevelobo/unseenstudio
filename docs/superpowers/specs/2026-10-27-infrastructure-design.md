# Infrastructure design: Terraform, Helm, Argo CD (draft for approval)

Status: design only. No Terraform, Helm or manifests have been written. Nothing is built until this document is approved.
`[owner]` = decided by the owner. `[default]` = the assistant's call. `[unverified]` = a number or fact not confirmed from an official source.
This supersedes the hosting sizing in `2026-10-25-backend-design.md` section 0.

## 1. Goals, non-goals, constraints

Goals
- Reproducible production on Azure from code: Terraform for cloud resources, Helm charts for workloads, Argo CD (GitOps) for everything inside the cluster.
- Backstage-ready: when an internal developer portal is added, nothing needs restructuring.
- Low cost, without giving up the backups, secrets handling and network posture in the backend design.

Non-goals (now): multi-region, high availability, a service mesh, managed Azure databases, Azure Bastion, Backstage itself, dev/UAT on Azure.
Anti-goals: secret values in git or Terraform state; any inbound port open on the Azure network; cloud-vendor-specific features that block moving the workloads elsewhere.

Owner decisions `[owner]`
- Azure only for production. Dev and UAT stay on free environments (local compose, Red Hat Developer Sandbox).
- Git registry: GitHub Container Registry (ghcr.io) for images (and optionally OCI Helm charts). No ACR.
- Postgres runs inside the cluster on attached persistent storage. No managed database services (avoid lock-in).
- Tailscale for administrative access. No Azure Bastion.
- Terraform scripts and Helm charts for the whole deployment; GitOps with Argo CD; Backstage as an IDP later.
- Edge: purchased domain, Cloudflare (DDoS, WAF, bot rules) via a Cloudflare Tunnel (`docs/runbooks/domain-and-edge-setup.md`).
- VM hardening: PowerShell DSC through Azure Machine Configuration, delivered and remediated by Azure Policy, with CIS benchmark policies grouped into their own initiatives (section 13a).
- Cluster: the owner plans to add a new node when Backstage is implemented, which this design reads as choosing option B (k3s on a VM) for launch with a second VM joined later as a k3s agent (confirm).

## 2. The cluster decision (needs the owner's choice)

Verified from Microsoft's AKS documentation (system node pools page, fetched 2026-10-27):
- System node pools require a VM of at least 4 vCPU and 4 GB.
- B-series (burstable) VMs are not supported for system node pools.
- System pools "must contain at least two nodes"; three are recommended for production.
So AKS cannot run on the small burstable VMs priced earlier. Earlier AKS estimates of Rs 4,000-6,000 were wrong.

Prices (Central India, Linux, pay-as-you-go, third-party aggregators, 730 h, about Rs 90 per USD) `[unverified]`:

| Option | Nodes | Approx monthly |
|---|---|---|
| A. AKS Free tier, 2 x D4pls_v5 (4 vCPU, 8 GB, ARM) | $62 each | VMs Rs 11,200 + standard load balancer about Rs 1,700 + disks, IP, backups about Rs 2,000 = **about Rs 15,000** |
| A'. AKS Free tier, 2 x D4as_v5 (4 vCPU, 16 GB, x64) | $81 each | **about Rs 18,500** |
| B. k3s on one VM, B2as_v2 (2 vCPU, 8 GB, x64) + attached data disk | $36 | VM Rs 3,230 + disks about Rs 1,000 + public IP Rs 330 + backups about Rs 150 = **about Rs 4,700** |

Why 8 GB and not 4 GB for option B: Argo CD, External Secrets, CloudNativePG, the Tailscale operator, cloudflared, the app and Postgres together need roughly 3.5-4.5 GB before the OS; 4 GB does not fit. A later Backstage (plus its own database) needs about 1.5 GB more, which is tight on 8 GB and comfortable on option A.

| | A. AKS | B. k3s on one VM |
|---|---|---|
| Control plane | Managed by Azure | You run it |
| Persistent volumes | Azure Disk CSI built in (attached disks per PVC) | One Terraform-attached data disk, local-path provisioner on it |
| Pod access to Azure (Key Vault, Blob) | Azure Workload Identity (per pod) | VM managed identity shared by all pods, or extra OIDC setup `[unverified]` |
| Upgrades | AKS auto-upgrade channels | You (system-upgrade-controller) |
| Redundancy | 2 nodes | None; rebuild from backups |
| Backstage headroom | Yes | Tight |

Everything above the cluster (Argo CD, platform charts, app charts, secrets flow, backups, Backstage conventions) is identical for both. The design therefore isolates the cluster in one swappable Terraform module (`modules/cluster-aks` or `modules/cluster-k3s-vm`).
`[default]` recommendation: option B to launch, because it is a third of the cost and the rest of the design does not change; move to option A by swapping the module when traffic or the portal justifies it. The owner stated "AKS", so this must be confirmed.

## 3. Repositories `[default]`

Separate infrastructure repo `reevelobo/unseenstudio-infra` (private) so infrastructure changes have their own review and credentials; the application repo `reevelobo/unseenstudio` keeps code, Dockerfile and the container build. The app repo's CI pushes an image to ghcr.io and opens a PR in the infra repo bumping the image tag (digest-pinned). Creating the repo is an outward-facing action and waits for approval.

```
unseenstudio-infra/
  catalog-info.yaml            # Backstage entities (section 11)
  mkdocs.yml, docs/            # TechDocs source, runbooks
  terraform/
    bootstrap/                 # one-time: state storage, GitHub OIDC (local state, then migrated)
    prod/                      # root module for production (calls modules below)
      main.tf  providers.tf  variables.tf  outputs.tf  versions.tf  backend.tf  prod.tfvars
    modules/
      identity-github-oidc/    # Entra app + federated credentials for GitHub Actions
      network/                 # RG, VNet, subnet, NSG (deny inbound), egress
      cluster-aks/             # option A
      cluster-k3s-vm/          # option B (VM, data disk, cloud-init, Tailscale on the host)
      keyvault/                # vault, RBAC, access for ESO identity
      backup-storage/          # storage account + container + lifecycle for Postgres backups
      workload-identities/     # user-assigned identities + federated credentials (ESO, CNPG backup)
      vm-hardening/            # policy definitions, initiatives + groups, assignments, exemptions, remediation (13a)
  scripts/
    bootstrap-argocd.sh        # one-time Argo CD install + root Application
    bootstrap.md               # ordered first-run checklist
  gitops/
    bootstrap/root-app.yaml    # app-of-apps entry point
    projects/                  # Argo AppProjects: platform, apps
    platform/                  # one Application per platform component (section 7)
    apps/
      unseen/                  # Applications for db + web
    envs/prod/                 # values overrides per component
  machine-configuration/       # class-based PowerShell DSC packages for Azure Machine Configuration
    modules/UnseenHardening/   # resource classes (Uh*), UhShell seam, manifest
    configurations/            # one DSC configuration per CIS section group
    tests/                     # Pester unit + container tests
    build.ps1
  charts/
    unseen-web/                # app chart
    unseen-db/                 # CloudNativePG cluster + backups
    cloudflared/               # small chart for the tunnel
  .github/workflows/
    terraform-plan.yml  terraform-apply.yml  charts-ci.yml  security-scan.yml  machine-config.yml
```

## 4. Terraform

- Versions pinned: `required_version`, providers (`azurerm` 4.x, `azuread`, `helm`/`kubernetes` only in the bootstrap step), lock file committed.
- State: Azure Storage blob container (versioning and soft delete on, shared-key access disabled, Entra auth), created by `terraform/bootstrap`, then state migrated there. Locking by blob lease.
- CI authentication: GitHub Actions OIDC federated credentials, no stored cloud secrets. Two identities: `plan` (Reader) on pull requests, `apply` (Contributor + role-assignment rights scoped to the resource group) only from the protected `prod` environment with manual approval.
- Secret values never pass through Terraform. It creates the Key Vault and the identities and permissions around it; humans put values in with `az keyvault secret set` (runbook). Generated database passwords are created by CloudNativePG inside the cluster.
- Resources: resource group(s), VNet and subnet, NSG with no inbound rules, explicit egress (a Standard public IP on the node or NAT, because Azure is retiring default outbound access for new subnets `[unverified]`), the cluster module, Key Vault (RBAC mode, soft delete and purge protection), backup storage account (private, TLS 1.2+, lifecycle rule 30 days), user-assigned identities with federated credentials, optional Azure Monitor alerts for budget.
- Option B specifics: Ubuntu LTS VM, system-assigned identity, a separate managed data disk with `prevent_destroy`, mounted for the k3s local-path storage; cloud-init installs k3s (`--secrets-encryption`, Traefik and ServiceLB disabled, embedded etcd with `--cluster-init` for snapshots) and Tailscale on the host with an ephemeral auth key; automatic security updates on.
- Option A specifics: AKS Free tier, OIDC issuer and workload identity enabled, Azure CNI overlay with network policy enabled, node image auto-upgrade, maintenance window, API server authorized IP ranges limited to the operator's address during bootstrap and then to nothing public (day-2 access via Tailscale).
- Tags on everything: `project`, `env`, `owner`, `repo`, `managed-by=terraform`.
- Quality gates in CI: `fmt -check`, `validate`, `tflint`, a policy scan (Trivy config or Checkov), `terraform-docs` output committed, plan posted on the PR.
- Budget: an Azure budget alert at an owner-set amount.

## 5. Access and network

- No inbound rules on the Azure network. Public traffic arrives only through the Cloudflare Tunnel (`cloudflared` Deployment, tunnel token from Key Vault), which forwards `/` and `/api` to the web Service.
- Tailscale replaces Bastion: the Tailscale Kubernetes operator in the cluster provides (a) the API-server proxy so `kubectl` works over the tailnet, (b) `tailscale` Ingresses that publish Argo CD (and later Backstage) only to the tailnet with automatic HTTPS names, (c) option B only: Tailscale SSH on the VM host. Tailscale ACLs (tags, group allow-lists) are committed in the infra repo and applied from there. The operator's OAuth client credentials live in Key Vault.
- Argo CD, Backstage and the Kubernetes API are never exposed to the public internet.
- In-cluster: default-deny `NetworkPolicy` per namespace; allow only web -> postgres, cloudflared -> web, ESO -> API server, backups -> object storage, and the DNS/egress each component needs.
- Node access: no SSH keys on nodes; option A nodes are managed, option B uses Tailscale SSH.

## 6. GitOps with Argo CD

- Argo CD is installed once by `scripts/bootstrap-argocd.sh` (Helm, pinned version, minimal components: dex, notifications and ApplicationSet off unless needed), then manages itself and everything else from `gitops/` (app-of-apps).
- AppProjects: `platform` (operators and cluster services) and `apps` (the workload), each limited to its namespaces and source repo.
- Sync order by waves: 0 operators and CRDs (External Secrets, CloudNativePG, Tailscale operator) -> 1 secret stores and network policies -> 2 database -> 3 web (migration Job as a `PreSync` hook) -> 4 tunnel.
- Automated sync with prune and self-heal for platform; the app syncs automatically but destructive changes (database) are guarded by `prune: false` on the database Application.
- Rollback = `git revert` on the infra repo. Drift is corrected automatically.
- CI never has cluster credentials. It builds images, opens a PR in the infra repo; merging the PR is the deployment.
- Image updates: digest pinning in values, bumped by the app repo's CI PR `[default]`; Renovate watches chart and provider versions.
- Argo CD access through the tailnet; SSO and RBAC (read-only vs admin) configured when a second user exists.

## 7. Platform components (Helm, pinned, sourced from each project's own chart repo)

External Secrets Operator (Key Vault backend), CloudNativePG operator (plus its object-store backup plugin; check the version's recommended plugin), Tailscale operator, metrics-server (only if the cluster lacks one), Argo CD itself, cloudflared (own chart). Optional later: Reloader, a Prometheus stack (heavy for these nodes), Kyverno.
Namespaces with Pod Security Admission `restricted` where possible: `argocd`, `platform`, `unseen`, `database`.

## 8. Application charts

`unseen-web`: Deployment (non-root, read-only root filesystem, all capabilities dropped, resource requests/limits, probes on `/api/health`), Service, ServiceAccount, ConfigMap (public settings: `PublicBaseUrl`, allowed hosts, token lifetimes), ExternalSecret (secrets mounted as files per the backend design section 5), NetworkPolicy, migration Job (hook) running the EF migration bundle as `unseen_migrator`, optional HPA/PDB off for one replica. Portable values: toggles for OpenShift Routes vs plain Services so the same chart serves the Developer Sandbox (arbitrary UID safe).
`unseen-db`: CloudNativePG `Cluster` (1 instance now, 2+ later), storage class and size (default 20 Gi), managed roles `unseen_app` and `unseen_migrator` (least privilege, backend design 4.4), `ScheduledBackup` daily, continuous WAL archiving to the backup container with 14-day retention, resource limits, Pod anti-affinity once more than one node exists.
`cloudflared`: Deployment, token via ExternalSecret, ingress rules in config.

## 9. Secrets

Key Vault holds: JWT signing key, OAuth client secrets (Google, Microsoft, GitHub), Turnstile secret, email provider credentials, GHCR pull token, Cloudflare tunnel token, Tailscale OAuth client, optional pepper. External Secrets Operator syncs them into Kubernetes Secrets (or files) using a workload identity (option A) or the node identity (option B). GHCR pull uses a read-only token (`read:packages`) with an expiry reminder; making the image public is an alternative if the image contains nothing sensitive. Rotation per backend design 5.5.

## 10. Backups and recovery `[default]`

RPO about 5 minutes (WAL archiving), RTO about 1-2 hours. Continuous WAL and daily base backups to Blob (private, versioned), 14-day retention; point-in-time restore. Restore drill before launch and quarterly, documented in a runbook. Terraform state is versioned in its own storage account. The attached data disk (option B) or PVC disk (option A) is protected with `prevent_destroy` and optional disk snapshots. Full rebuild path: `terraform apply` -> bootstrap script -> Argo syncs -> restore the database from Blob.

## 11. Backstage readiness (no Backstage work now)

- `catalog-info.yaml` in each repo declaring the `System` (unseenstudio), `Component` (web), `Resource` (postgres, cluster), owner `Group`, with annotations: `github.com/project-slug`, `argocd/app-name`, `backstage.io/kubernetes-id`, `backstage.io/techdocs-ref: dir:.`.
- Consistent labels on every workload: `app.kubernetes.io/name|part-of|component|managed-by` and `backstage.io/kubernetes-id`, so the Kubernetes and Argo CD plugins can find resources.
- Docs and runbooks as Markdown with `mkdocs.yml` (TechDocs).
- Terraform modules and charts are parameterised and documented so Software Templates can later scaffold new services (chart + Argo Application + catalog file).
- When added, Backstage deploys as another Argo Application with its own CloudNativePG database and GitHub sign-in, reachable only over the tailnet.

## 12. CI/CD (GitHub Actions)

`terraform-plan.yml` (PR: fmt, validate, tflint, scan, plan), `terraform-apply.yml` (merge to main, `prod` environment approval), `charts-ci.yml` (helm lint, kubeconform, chart-testing, render with the prod values), `security-scan.yml` (secret scan, image scan). The application repo gets a workflow building a multi-arch (or x64) image, pushing to ghcr.io by digest, and opening the tag-bump PR. All workflows authenticate with OIDC. `main` changes only through approved PRs (repo rule).

## 13. Security baseline

Pod Security `restricted`, default-deny network policies, no privileged pods, image digests pinned, secrets encrypted at rest (k3s flag or AKS default), automatic OS/node security updates, Argo CD and Kubernetes API reachable only over the tailnet, least-privilege cloud roles, audit of Argo/Terraform changes through git history.

## 13a. VM hardening: Azure Machine Configuration (PowerShell DSC) + Azure Policy `[owner]`

Owner decision: harden the VM with PowerShell DSC delivered by Azure Policy, which remediates drift, with CIS benchmark policies grouped into separate policy initiatives.

Verified (Microsoft Learn, fetched 2026-10-27):
- Azure Machine Configuration (the Azure Policy feature formerly called Guest Configuration) audits or configures OS settings on Azure VMs and Arc machines.
- Ubuntu Server 16.04-26.x is supported. **Arm64 is not supported on Azure VMs**, so the VM must be x64 (B2as_v2 is; the D4pls_v5 ARM size priced in section 2 is not usable).
- Custom policies have three modes: Audit, Apply and Monitor, Apply and Autocorrect (brings the machine back into conformance on drift).
- Up to 50 guest assignments per machine.
- Linux DSC content is authored as a custom resource module built from PowerShell classes (Microsoft's packaging guide states this for Linux), compiled with the prerelease PSDesiredStateConfiguration 3.0.0 (the Gallery lists `3.0.0-beta1` as unlisted, so pin whatever the current prerelease is). The original "PowerShell DSC for Linux" is no longer supported. Owner decision: use our own class-based resources, not `nxtools`.
- Package limits: zip, 100 MB uncompressed; package type `Audit` or `AuditAndSet`; applying needs Guest Configuration extension 1.26.24+; the authoring module runs on Ubuntu 18+; no secrets inside packages.
Not verified: behaviour of auto-correct for each resource type, evaluation intervals, the extension's memory footprint on a small VM, whether a package can be fetched with the VM's identity instead of a SAS token, and whether Machine Configuration applies to AKS nodes (the docs read do not mention it; AKS nodes are Microsoft-managed, which is another reason this favours a VM).

Design
1. **Initiatives (policy sets), managed in Terraform (`modules/vm-hardening`)**
   - `prereqs`: built-in policies that give the VM a system-assigned identity and install the Guest Configuration extension (exact built-in names to be confirmed).
   - `cis-ubuntu-os`: custom policies, one per top-level section of the chosen CIS Ubuntu Linux benchmark, each placed in its own `policy_definition_group` (group names = benchmark section) so compliance is reported per group. Level 1 and Level 2 are separate groups so they can be enabled independently.
   - `k3s-node`: our own group for Kubernetes/k3s node settings (kernel parameters, required modules), kept apart from the CIS sections.
   - `azure-platform-baseline`: built-in Azure policies for the resources around the VM (storage secure transfer, Key Vault protection, no inbound NSG rules, disk encryption), mapped from the CIS Microsoft Azure Foundations Benchmark; its own initiative and group set.
2. **Assignment**: at resource-group scope with a system-assigned identity and the roles needed for `DeployIfNotExists`; remediation tasks cover existing machines; new VMs (such as the later Backstage node) are covered automatically.
3. **Rollout per group**: Audit first, then Apply and Monitor, then Apply and Autocorrect, promoted one group at a time through an initiative parameter, each step by pull request.
4. **Packages**: `machine-configuration/` in the infra repo holds the DSC configurations (`configurations/<group>.ps1`), Pester tests, and `build.ps1` which runs `New-GuestConfigurationPackage`, tests it, publishes the zip to a versioned private Blob container and generates the policy JSON with `New-GuestConfigurationPolicy`. The generated JSON and the content hash are what Terraform consumes. Planned: about 8-12 packages, well under the 50-assignment limit.
5. **Control coverage (class-based, owner decision)**: one module `UnseenHardening` with a small set of generic `[DscResource()]` classes, each implementing `Get()`, `Test()` (no side effects) and `Set()`: `UhSysctl`, `UhFileLine`, `UhFilePermission`, `UhKernelModule`, `UhServiceState`, `UhPackageState`, `UhAuditdRule`, `UhMountOption` (audit-only), `UhCommandCheck` (read-only checks for controls that cannot be automated). A CIS control is one instance named after its control ID. All command execution goes through one `UhShell` class so unit tests can mock the OS. Inputs are validated against strict patterns; commands use full paths and argument arrays, never string-built shell. Tests: Pester unit tests (mocked `UhShell`), container tests for file-based resources, a throwaway VM for sysctl/service/mount, PSScriptAnalyzer in CI. Module is SemVer-versioned and bundled into each package.
6. **Known conflicts with Kubernetes**: CIS items such as disabling IP forwarding, blocking the `overlay`/`br_netfilter` modules, host firewall rules that clash with the CNI and kube-proxy, and restrictive mount options break k3s. These are recorded as policy exemptions with a reason and an expiry, not silently skipped.
7. **Safety rules**: never auto-correct anything that needs a reboot or touches sshd, PAM, networking, containerd or Tailscale until proven on a throwaway clone of the VM built from the same Terraform. Azure serial console and Run Command stay available as break-glass access. Package changes go through the normal PR and plan review.
8. **CIS content**: the repo holds our own control IDs, descriptions and code, not copied benchmark text; check CIS terms before using the benchmark in tooling.
9. **Risks**: dependence on the prerelease PSDesiredStateConfiguration 3.0.0 for Linux, owning about a dozen resource classes and the control definitions, and rework when the benchmark version changes.

## 14. Deliverables when approved

Everything in the tree in section 3: the Terraform bootstrap and prod roots with all modules for the chosen cluster option, the three Helm charts, Argo CD bootstrap and Applications, the four workflows, runbooks (first-run bootstrap, secrets population, restore drill, rotation, Tailscale ACLs), and `catalog-info.yaml`/TechDocs files. Validation before claiming done: `terraform validate` and `plan` against a real subscription, `helm lint` and render of every chart, and a full install on a local kind/k3d cluster with Argo CD to prove the GitOps tree syncs. Running `apply` on the owner's subscription needs explicit approval.

## 15. Open items

1. Cluster option B (k3s on one x64 VM) taken as chosen for launch, second VM joins as a k3s agent for Backstage (section 2). Confirm.
1a. Which CIS Ubuntu benchmark version and which levels (Level 1 only at launch is the proposal) (section 13a).
2. Creating `unseenstudio-infra` as a separate repo (section 3).
3. Owner-set monthly budget alert amount.
4. Private GHCR image with a pull token, or public image.
5. Verify before building: current Azure VM and disk prices, AKS minimum node count in practice, Azure outbound-access rules for new subnets, Tailscale operator API-server proxy behaviour, CloudNativePG backup plugin version, and the Workload Identity approach on k3s.
