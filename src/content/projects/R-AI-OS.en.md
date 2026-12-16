---
image: "/projects/R-AI-OS.png"
title: "R-AI-OS"
category: "Security"
area: "lab"
status: "Active"
version: "v3.11.0"
summary: "A local control plane written in Rust that coordinates AI agents with security policies, an auditable ledger, context management and several protocol interfaces."
techStack: [Rust, Tokio, Ratatui, Axum, SQLite, MCP, fastembed, WebSocket, TCP]
github: https://github.com/alazndy/R-AI-OS
downloads:
  - title: "GitHub Releases"
    href: "https://github.com/alazndy/r-ai-os/releases"
    description: "Published releases and distribution assets."
    format: "Release"
manuals:
  - title: "Kurulum ve Setup"
    href: "https://github.com/alazndy/R-AI-OS/blob/master/docs/WIKI/05-Installation-and-Setup.md"
    description: "Rust toolchain, build, install and first bootstrap."
    format: "Markdown"
  - title: "Security Model"
    href: "https://github.com/alazndy/R-AI-OS/blob/master/docs/WIKI/02-Security-Model.md"
    description: "Security kernel, policy gate and daemon communication model."
    format: "Markdown"
  - title: "CLI Reference"
    href: "https://github.com/alazndy/R-AI-OS/blob/master/docs/WIKI/06-CLI-Commands-Reference.md"
    description: "raios CLI commands and examples."
    format: "Markdown"
gallery:
  - src: "/projects/R-AI-OS.png"
    alt: "R-AI-OS agent orchestration kernel"
    caption: "A security and orchestration control plane for agent swarms."
---

## Overview

R-AI-OS is a Rust kernel project that coordinates Claude Code, Codex CLI, OpenCode, Antigravity and other MCP-compatible agents through a local control plane. It limits tool access by policy, records actions and keeps human approval in the flow.

## Security Kernel

- **Path boundary:** Rejects paths outside the workspace for calls that pass through the kernel.
- **Policy manager:** Allow, deny or confirm rules for tool calls.
- **Audit chain:** Decisions go to a SHA-256 hash-chained SQLite ledger.
- **Egress filter:** Domain allowlist for HTTP/HTTPS.
- **Redaction:** Masks secrets and personal data before logging.
- **Session auth:** Bearer token and Host check for the local HTTP API.

> **Scope:** R-AI-OS is a policy proxy, not an OS sandbox. It only checks calls that pass through it. If you need containment, run the agent inside a container or VM.

## Interfaces

A TUI, the `raios` CLI, an MCP server (port `42070`), a daemon (`42069`), HTTP/WebSocket (`42071`), a VS Code extension and a system tray.

## Status

Active development. Current version v3.11.0.
