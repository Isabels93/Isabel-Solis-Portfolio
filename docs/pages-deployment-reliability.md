# GitHub Pages deployment investigation

## Findings on December 13, 2026

The workflow has separate build/check and publishing jobs. A failed workflow is not necessarily a failed Pages deployment. Reviewing the 89 available runs during this investigation showed 81 successes, four failures, two cancellations, one startup failure, and one run still in progress. Counts describe that snapshot, not a permanent success-rate metric.

| Run | Result and evidence |
| --- | --- |
| [1](https://github.com/Isabels93/Isabel-Solis-Portfolio/actions/runs/42889249158) | Node setup failed because npm caching expected a lockfile. The current workflow uses pnpm with its lockfile. Publishing never ran. |
| [66](https://github.com/Isabels93/Isabel-Solis-Portfolio/actions/runs/49022743688) | Browser check failed on Ollie animation counts. Publishing never ran. |
| [67](https://github.com/Isabels93/Isabel-Solis-Portfolio/actions/runs/49023100342) | Browser check failed on the mobile category picker. Publishing never ran. |
| [85](https://github.com/Isabels93/Isabel-Solis-Portfolio/actions/runs/49087656566) | Build and publishing passed; publishing took about eight seconds. |
| [86](https://github.com/Isabels93/Isabel-Solis-Portfolio/actions/runs/49152637242) | Build and publishing passed; publishing took about nine minutes, 38 seconds. |
| [87](https://github.com/Isabels93/Isabel-Solis-Portfolio/actions/runs/49155485792) | Build and publishing passed; publishing took about seven minutes, 53 seconds. |
| [88](https://github.com/Isabels93/Isabel-Solis-Portfolio/actions/runs/49158175797) | All build/browser checks passed. Pages accepted the artifact, stayed `deployment_queued` for roughly five minutes, then returned `deployment_failed`. Retrying only publishing also failed. |
| [89](https://github.com/Isabels93/Isabel-Solis-Portfolio/actions/runs/49159637632) | A fresh manual run for the same commit passed all checks and uploaded a fresh artifact. Pages stayed `deployment_queued` for the full ten-minute limit, then the action timed out and canceled the deployment at 20:42:16 UTC (2:42:16 p.m. Central). |

The fresh Pages artifact was 158,275,487 bytes compressed. Downloading and inspecting that actual CI artifact confirmed a valid ZIP containing `artifact.tar`, 777 files totaling 173,893,814 bytes, no symbolic or hard links, and no files lacking public read permissions. Its largest file was 7,654,677 bytes. GitHub's published-site limit is 1 GB. The current workflow has the required Pages/OIDC permissions, a build dependency, and the `github-pages` environment. No 403, 429, content-validation error, or permissions error appeared in the Pages publishing logs. The connected GitHub app separately lacked permission to request a workflow retry; the existing local GitHub login successfully requested it. That app permission error was not the publishing failure.

These observations locate the current failure in Pages publishing, but do not establish GitHub's underlying backend cause. The Pages status endpoint returned only a status, without further error details. Do not describe queue congestion, file size, throttling, or a service-wide outage as a confirmed cause.

## Workflow improvements

- `cancel-in-progress: false` lets an active release finish while keeping the newest queued release. This follows GitHub's static-site workflow example. Previously a newer release could cancel an active one; that is an avoidable risk, not a demonstrated explanation for run 88.
- A failed publishing step now records the commit, run URL, Pages status, HTTP status, and GitHub request ID in its job summary. It does not print credentials, suppress deployment failure, retry indefinitely, or skip application checks.
- Preserve the current ten-minute timeout. The deploy action caps it at ten minutes; increasing the configured value would not fix the queue failure.

The improvements do not repair a stuck Pages backend. Do not keep rebuilding unchanged code to address a publishing queue failure. First inspect the existing run and Pages status. For a confirmed transient failure, retry only the failed job once; if the failure repeats, preserve the evidence for GitHub Support.

## Support report draft

Repository: `Isabels93/Isabel-Solis-Portfolio`; site: `https://isabelcsolis.com/`.

On December 13, 2026, Pages publishing slowed sharply after run 85. Runs 86 and 87 eventually succeeded, but run 88 failed after remaining `deployment_queued`. Its failed-job retry also failed. A fresh run 89 uploaded a new artifact for the same commit and remained queued until the ten-minute timeout; the action canceled it at 20:42:16 UTC. Please investigate the repository's Pages deployment queue and provide the internal reason for `deployment_failed` on commit `64a41795f0c55c1195c1cebfd61bc21794dc54b8`. Build, browser checks, and artifact upload all passed. The artifact is approximately 158 MB compressed, below the supported site-size limit. Run links and timing evidence are in the table above.

This is a prepared draft; no support message has been sent. Add the latest run outcome and its deployment request ID before submitting.

## References

- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub's static Pages workflow and concurrency guidance](https://github.com/actions/starter-workflows/blob/main/pages/static.yml)
- [Deploy action status handling and maximum timeout](https://github.com/actions/deploy-pages/blob/v4/src/internal/deployment.js)
