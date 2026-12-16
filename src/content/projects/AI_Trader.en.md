---
image: "/projects/AI_Trader.png"
title: "AI Trader"
category: "AI & Finance"
area: "lab"
status: "Active"
summary: "An experimental private trading platform: a FastAPI market data and strategy backend with Next.js dashboards for indicators, strategies, backtests and paper trading."
techStack: [Python, FastAPI, pandas, NumPy, scikit-learn, XGBoost, CCXT, yfinance, Firebase, Next.js 16, React 19, TypeScript, Lightweight Charts]
date: 2025-11-20
github: https://github.com/alazndy/AI-Trader
manuals:
  - title: "AI Trader README"
    href: "https://github.com/alazndy/AI-Trader/blob/master/README.md"
    description: "Project start and development commands."
    format: "Markdown"
gallery:
  - src: "/projects/AI_Trader.png"
    alt: "AI Trader market analysis dashboard"
    caption: "Dashboard concept for market data, strategy results and trade records."
---

## Overview

AI Trader is an experimental full-stack platform that reads market data and analyses it with technical indicators and strategies. FastAPI serves the backend; the dashboards are Next.js applications.

## Backend

- **Market data:** Binance ticker and OHLCV data through CCXT, plus yfinance helpers.
- **Indicators:** RSI with BUY/SELL/NEUTRAL signals.
- **Strategies:** Analysis for a chosen symbol, timeframe and parameters.
- **Backtest:** Runs a strategy on historical data and saves the result to Firebase.
- **Paper trading:** A simulation loop with signal records.
- **Dashboard API:** Lists signal and trade history.

## Status

Active development. This page makes no claim about real-money performance or profit and is not investment advice.
