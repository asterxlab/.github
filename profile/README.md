<a href="https://asterxlabs.com/en"><img width="100%" src="https://raw.githubusercontent.com/asterxlab/.github/main/profile/assets/social-en.png" alt="asterxlabs — From experiments to products."></a>

<p align="center">
  <a href="https://asterxlabs.com/en"><strong>Website</strong></a> &nbsp; · &nbsp;
  <a href="https://asterxlabs.com/en/research">Research</a> &nbsp; · &nbsp;
  <a href="https://asterxlabs.com/en/products">Products</a> &nbsp; · &nbsp;
  <a href="https://asterxlabs.com/en/contact">Contact</a>
</p>

**asterxlabs** is an independent technology research lab in Vietnam. We build prototypes to answer practical questions about AI, network protocols, mobile apps and the web. Here on GitHub, you can explore the code and run our experiments yourself.

## Code activity

<a href="https://github.com/asterxlab/AXP/commits/main/"><img width="100%" src="https://raw.githubusercontent.com/asterxlab/.github/main/profile/assets/activity.svg" alt="AXP main branch totals and daily commits for the 28 days ending at the latest commit"></a>

<sub>¹ Nonblank Rust lines, including comments and tests. The chart covers the 28 days ending with the latest commit on main. <a href="https://github.com/asterxlab/.github/actions/workflows/activity.yml">Daily refresh</a> · <a href="https://github.com/asterxlab/AXP/graphs/contributors">Contributors</a></sub>

### Engineering highlights

| Change | What we tested | Code |
| --- | --- | --- |
| Linux permissions | Can two tunnel workers exchange packets with no root privileges or effective capabilities? | [`50d9e75`](https://github.com/asterxlab/AXP/commit/50d9e75) |
| Repeatable builds | Do two Linux x64 builds produce identical AXP Lab archives? | [`d2fc310`](https://github.com/asterxlab/AXP/commit/d2fc310) |
| Device access | Can the server revoke one device while a second stays connected? | [`8dc9a88`](https://github.com/asterxlab/AXP/commit/8dc9a88) |
| Certificate renewal | Can a client reconnect with a new key under the same certificate authority? | [`bdb1c01`](https://github.com/asterxlab/AXP/commit/bdb1c01) |
| Protocol decoding | How does the decoder handle truncated packets and inconsistent lengths? | [`a48c681`](https://github.com/asterxlab/AXP/commit/a48c681) |

[![AXP compatibility](https://github.com/asterxlab/AXP/actions/workflows/compatibility.yml/badge.svg?branch=main)](https://github.com/asterxlab/AXP/actions/workflows/compatibility.yml) &nbsp; [All commits](https://github.com/asterxlab/AXP/commits/main/) · [Release history](https://github.com/asterxlab/AXP/releases) · [Development plan](https://github.com/asterxlab/AXP/blob/main/TASKS.md)

## Featured research

<a href="https://github.com/asterxlab/AXP"><img width="100%" src="https://raw.githubusercontent.com/asterxlab/.github/main/profile/assets/axp-cover.png" alt="AXP — Aster Exchange Protocol, in development"></a>

### What happens when a connection drops before the reply arrives?

A server receives a batch of messages, but the connection breaks before the client gets an acknowledgement. **[Aster Exchange Protocol](https://github.com/asterxlab/AXP)** lets us recreate that failure in Rust and measure how long it takes for the next acknowledgement to arrive.

[Run the experiment](https://github.com/asterxlab/AXP#quick-start) &nbsp; · &nbsp; [Explore AXP Core](https://github.com/asterxlab/AXP/tree/main/axp-core) &nbsp; · &nbsp; [See test results](https://github.com/asterxlab/AXP/actions/workflows/compatibility.yml)

### Inside the Rust workspace

| Component | What you can explore |
| --- | --- |
| [AXP Core](https://github.com/asterxlab/AXP/tree/main/axp-core) | How a byte stream becomes frames and how the decoder limits memory use. |
| [Client](https://github.com/asterxlab/AXP/blob/main/src/bin/axp-client.rs) and [Server](https://github.com/asterxlab/AXP/blob/main/src/bin/axp-server.rs) | How peers establish a connection and exchange test traffic in separate processes. |
| [AXP CLI](https://github.com/asterxlab/AXP/blob/main/src/bin/axp.rs) | How operators create identities and manage connections. |
| [AXP Lab](https://github.com/asterxlab/AXP/blob/main/src/soak.rs) | How repeated connections affect memory use, threads and file descriptors. |
| [Tunnel](https://github.com/asterxlab/AXP/blob/main/src/bin/axp-tun.rs) | How IP packets move between a virtual interface and an authenticated transport. |

### How we check a result

We start with a controlled failure, record what happened and turn it into a regression test. For example, when a certificate changes, we check both sides of the decision. The revoked device must lose access, and the other device must still be able to send packets.

Our [compatibility suite](https://github.com/asterxlab/AXP/actions/runs/51293134943) runs on Linux x64, Linux ARM64 and Windows x64. The Linux tests also exercise two isolated kernels, so the client and server have independent network stacks.

**Development status** · AXP is experimental. Long-duration testing, independent security review and signed distribution packages remain open work.

## More research at asterxlabs

<table>
<tr>
<td width="50%" valign="top">
<a href="https://asterxlabs.com/en/research/7-ai-artificial-intelligence-research-development-asterxlabs"><img width="100%" src="https://raw.githubusercontent.com/asterxlab/.github/main/profile/assets/field-ai.svg" alt="Artificial intelligence"></a>
<br><br>
<strong><a href="https://asterxlabs.com/en/research/7-ai-artificial-intelligence-research-development-asterxlabs">Artificial intelligence</a></strong>
<p>How can we extract text from documents and trace an AI-generated answer back to its source?</p>
</td>
<td width="50%" valign="top">
<a href="https://asterxlabs.com/en/research/4-it-systems-data"><img width="100%" src="https://raw.githubusercontent.com/asterxlab/.github/main/profile/assets/field-it.svg" alt="Systems &amp; data"></a>
<br><br>
<strong><a href="https://asterxlabs.com/en/research/4-it-systems-data">Systems &amp; data</a></strong>
<p>When a workflow breaks between applications, how do we find out where the data stopped moving?</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://asterxlabs.com/en/products"><img width="100%" src="https://raw.githubusercontent.com/asterxlab/.github/main/profile/assets/field-app.svg" alt="Mobile applications"></a>
<br><br>
<strong><a href="https://asterxlabs.com/en/products">Mobile applications</a></strong>
<p>Which parts of an app can run on the device when connectivity is limited?</p>
</td>
<td width="50%" valign="top">
<a href="https://asterxlabs.com/en/research/5-web-digital-platforms"><img width="100%" src="https://raw.githubusercontent.com/asterxlab/.github/main/profile/assets/field-web.svg" alt="Web platforms"></a>
<br><br>
<strong><a href="https://asterxlabs.com/en/research/5-web-digital-platforms">Web platforms</a></strong>
<p>How do language, screen size and network speed change the experience of using a website?</p>
</td>
</tr>
</table>

## Work with us

- **Reproduce a result.** Start with the [local experiment](https://github.com/asterxlab/AXP#quick-start) and compare your measurements with the [benchmarks](https://github.com/asterxlab/AXP#benchmarks).
- **Report a bug.** Open an [AXP issue](https://github.com/asterxlab/AXP/issues/new) with the commit, operating system, reproduction steps and expected behavior. Remove credentials, private keys and sensitive traffic from logs.
- **Suggest an experiment.** Tell us what you want to measure, which constraints matter and what outcome would change your decision.

Have a research question or a result to share? [Get in touch with the lab →](https://asterxlabs.com/en/contact)
