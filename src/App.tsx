import React, { useState, useEffect, useMemo, useRef } from 'react';

// ============================================================================
// EMBEDDED HIGH-CONTRAST VIBRANT DARK MODE STYLESHEET
// ============================================================================
const EMBEDDED_CSS = `
  *, *::before, *::after {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
  }

  html, body {
    margin: 0;
    padding: 0;
    background-color: #07090e;
    color: #f8fafc;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  .app-shell {
    --accent-1: #0284c7;
    --accent-2: #06b6d4;
    --accent-gradient: linear-gradient(135deg, #0284c7 0%, #0ea5e9 52%, #06b6d4 100%);
    --accent-soft: rgba(14, 165, 233, 0.16);
    --accent-border: rgba(56, 189, 248, 0.55);
    --accent-text: #38bdf8;
    --accent-shadow: rgba(14, 165, 233, 0.34);

    min-height: 100vh;
    background:
      radial-gradient(circle at 92% 3%, rgba(6, 182, 212, 0.15) 0%, transparent 40%),
      radial-gradient(circle at 8% 12%, rgba(59, 130, 246, 0.12) 0%, transparent 38%),
      #07090e;
    color: #f8fafc;
    padding-bottom: 96px;
  }

  .app-shell[data-workout="B1"] {
    --accent-1: #047857;
    --accent-2: #10b981;
    --accent-gradient: linear-gradient(135deg, #047857 0%, #059669 52%, #10b981 100%);
    --accent-soft: rgba(16, 185, 129, 0.16);
    --accent-border: rgba(52, 211, 153, 0.55);
    --accent-text: #34d399;
    --accent-shadow: rgba(16, 185, 129, 0.34);
  }

  .app-shell[data-workout="A2"] {
    --accent-1: #6d28d9;
    --accent-2: #db2777;
    --accent-gradient: linear-gradient(135deg, #6d28d9 0%, #9333ea 50%, #db2777 100%);
    --accent-soft: rgba(192, 38, 211, 0.16);
    --accent-border: rgba(232, 121, 249, 0.55);
    --accent-text: #e879f9;
    --accent-shadow: rgba(192, 38, 211, 0.34);
  }

  .app-shell[data-workout="B2"] {
    --accent-1: #c2410c;
    --accent-2: #d97706;
    --accent-gradient: linear-gradient(135deg, #c2410c 0%, #ea580c 52%, #f59e0b 100%);
    --accent-soft: rgba(245, 158, 11, 0.16);
    --accent-border: rgba(251, 191, 36, 0.55);
    --accent-text: #fbbf24;
    --accent-shadow: rgba(245, 158, 11, 0.34);
  }

  /* Sticky High-Contrast Dark Glass Top Bar */
  .top-bar {
    position: sticky;
    top: 0;
    z-index: 30;
    background-color: rgba(11, 15, 23, 0.92);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid #263248;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.55);
  }

  .top-bar-inner {
    max-width: 560px;
    margin: 0 auto;
    padding: 10px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .brand-group {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .brand-icon {
    width: 38px;
    height: 38px;
    border-radius: 13px;
    background: var(--accent-gradient);
    color: #ffffff;
    box-shadow: 0 4px 14px var(--accent-shadow);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background 0.25s ease, box-shadow 0.25s ease;
  }

  .brand-title {
    margin: 0;
    font-size: 16px;
    font-weight: 900;
    color: #ffffff;
    letter-spacing: -0.02em;
    line-height: 1.15;
  }

  .brand-sub {
    margin: 2px 0 0;
    font-size: 11px;
    font-weight: 600;
    color: #94a3b8;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .header-controls {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  .audio-pill {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 6px;
    border-radius: 999px;
    background-color: #131926;
    border: 1px solid #2d3b55;
  }

  .audio-test-btn {
    padding: 5px 9px;
    border-radius: 999px;
    border: 1px solid #334155;
    background-color: #1e293b;
    color: #f8fafc;
    font-size: 11px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }

  .audio-test-btn:active {
    transform: scale(0.92);
  }

  .timer-icon-btn.muted {
    background-color: rgba(239, 68, 68, 0.2);
    border-color: rgba(248, 113, 113, 0.5);
    color: #fca5a5;
  }

  /* Session 45:00 Timer Pill */
  .session-timer-pill {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 5px 7px 5px 11px;
    border-radius: 999px;
    background-color: #131926;
    border: 1px solid #2d3b55;
    flex-shrink: 0;
    transition: all 0.2s ease;
  }

  .session-timer-pill.running {
    background-color: rgba(16, 185, 129, 0.16);
    border-color: #34d399;
    box-shadow: 0 0 14px rgba(16, 185, 129, 0.25);
  }

  .session-timer-pill.overtime {
    background-color: rgba(239, 68, 68, 0.2);
    border-color: #f87171;
  }

  .clock-readout {
    display: flex;
    align-items: center;
    gap: 5px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 13px;
    font-weight: 800;
    color: #ffffff;
  }

  .session-timer-pill.running .clock-readout {
    color: #6ee7b7;
  }

  .session-timer-pill.overtime .clock-readout {
    color: #fca5a5;
  }

  .timer-icon-btn {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    border: 1px solid #334155;
    background-color: #1e293b;
    color: #e2e8f0;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.1s ease, background-color 0.15s ease;
  }

  .timer-icon-btn:active {
    transform: scale(0.92);
  }

  .timer-icon-btn.primary {
    background: var(--accent-gradient);
    border-color: transparent;
    color: #ffffff;
    box-shadow: 0 2px 10px var(--accent-shadow);
  }

  /* High-Contrast Automatic Rest Timer Banner */
  .rest-banner {
    background: linear-gradient(135deg, #1d4ed8 0%, #0284c7 60%, #0891b2 100%);
    border-top: 1px solid rgba(125, 211, 252, 0.45);
    padding: 11px 14px 9px;
    color: #ffffff;
  }

  .rest-banner-inner {
    max-width: 560px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }

  .rest-info {
    min-width: 0;
  }

  .rest-time-row {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }

  .rest-countdown {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 23px;
    font-weight: 900;
    color: #ffffff;
    line-height: 1;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
  }

  .rest-tag {
    font-size: 10px;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #bae6fd;
  }

  .rest-ex-name {
    margin: 3px 0 0;
    font-size: 12px;
    font-weight: 700;
    color: #f0f9ff;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .rest-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }

  .rest-btn {
    padding: 7px 11px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.45);
    background-color: rgba(15, 23, 42, 0.35);
    color: #ffffff;
    font-size: 12px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }

  .rest-btn:active {
    transform: scale(0.94);
  }

  .rest-btn.skip {
    background-color: rgba(7, 9, 14, 0.55);
    border-color: rgba(255, 255, 255, 0.3);
  }

  .rest-progress-track {
    max-width: 560px;
    margin: 8px auto 0;
    height: 6px;
    border-radius: 999px;
    background-color: rgba(7, 9, 14, 0.45);
    overflow: hidden;
  }

  .rest-progress-fill {
    height: 100%;
    border-radius: 999px;
    background-color: #67e8f9;
    box-shadow: 0 0 8px rgba(103, 232, 249, 0.8);
    transition: width 0.9s linear;
  }

  /* Superset 0s Transition Notice */
  .superset-banner {
    background: linear-gradient(90deg, #d97706 0%, #ea580c 100%);
    border-top: 1px solid #fcd34d;
    padding: 9px 14px;
    text-align: center;
    font-size: 12px;
    font-weight: 900;
    color: #ffffff;
    letter-spacing: 0.02em;
  }

  /* Rest Complete Alert Banner */
  .rest-complete-banner {
    background: linear-gradient(90deg, #047857 0%, #10b981 100%);
    border-top: 1px solid #6ee7b7;
    padding: 10px 14px;
  }

  .rest-complete-inner {
    max-width: 560px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    color: #ffffff;
    font-size: 13px;
    font-weight: 900;
  }

  /* Main Container */
  .main-container {
    max-width: 560px;
    margin: 0 auto;
    padding: 14px 12px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  /* Workout Day Selector Grid */
  .day-selector {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }

  .day-pill {
    padding: 10px 6px;
    border-radius: 18px;
    background-color: #111622;
    border: 1px solid #263248;
    color: #cbd5e1;
    text-align: center;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
    transition: all 0.18s ease;
  }

  .day-pill:active {
    transform: scale(0.96);
  }

  .day-pill.active {
    background: var(--accent-gradient);
    border-color: rgba(255, 255, 255, 0.35);
    color: #ffffff;
    box-shadow: 0 8px 20px var(--accent-shadow);
  }

  .day-pill-id {
    font-size: 15px;
    font-weight: 900;
    line-height: 1.1;
  }

  .day-pill-label {
    font-size: 10px;
    font-weight: 700;
    margin-top: 3px;
    opacity: 0.92;
  }

  /* High-Contrast Gradient Hero Summary Card */
  .hero-card {
    border-radius: 24px;
    padding: 18px;
    background: var(--accent-gradient);
    border: 1px solid rgba(255, 255, 255, 0.25);
    color: #ffffff;
    box-shadow: 0 12px 30px var(--accent-shadow);
    transition: background 0.25s ease, box-shadow 0.25s ease;
  }

  .hero-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
  }

  .hero-badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 800;
    background-color: rgba(7, 9, 14, 0.32);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.35);
    margin-bottom: 7px;
  }

  .hero-title {
    margin: 0;
    font-size: 20px;
    font-weight: 900;
    color: #ffffff;
    letter-spacing: -0.02em;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .ghost-btn {
    padding: 7px 11px;
    border-radius: 12px;
    background-color: rgba(7, 9, 14, 0.34);
    border: 1px solid rgba(255, 255, 255, 0.38);
    color: #ffffff;
    font-size: 11px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    flex-shrink: 0;
  }

  .ghost-btn:active {
    transform: scale(0.95);
  }

  .hero-stats {
    margin-top: 15px;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.28);
  }

  .hero-stats-row {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    font-weight: 700;
    color: rgba(255, 255, 255, 0.95);
    margin-bottom: 8px;
  }

  .hero-stats-row strong {
    color: #ffffff;
    font-weight: 900;
  }

  .progress-track {
    height: 8px;
    border-radius: 999px;
    background-color: rgba(7, 9, 14, 0.38);
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    border-radius: 999px;
    background-color: #ffffff;
    box-shadow: 0 0 12px rgba(255, 255, 255, 0.85);
    transition: width 0.25s ease;
  }

  /* High-Contrast Dark Exercise Card */
  .exercise-card {
    border-radius: 24px;
    background-color: #111622;
    border: 1px solid #263248;
    overflow: hidden;
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45);
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .exercise-card.all-done {
    border-color: #10b981;
    box-shadow: 0 0 0 1px rgba(16, 185, 129, 0.35), 0 10px 28px rgba(16, 185, 129, 0.16);
  }

  .exercise-header {
    padding: 15px 15px 13px;
    border-bottom: 1px solid #1e293b;
  }

  .exercise-title-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
  }

  .exercise-meta-top {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 4px;
  }

  .ex-index {
    font-size: 11px;
    font-weight: 900;
    color: var(--accent-text);
  }

  .ex-target-pill {
    font-size: 11px;
    font-weight: 700;
    color: #cbd5e1;
  }

  .superset-chip {
    padding: 2px 8px;
    border-radius: 7px;
    font-size: 10px;
    font-weight: 900;
    letter-spacing: 0.04em;
    background-color: rgba(245, 158, 11, 0.2);
    border: 1px solid #fbbf24;
    color: #fde68a;
  }

  .exercise-name {
    margin: 0;
    font-size: 16px;
    font-weight: 900;
    color: #ffffff;
    line-height: 1.25;
  }

  .rest-chip {
    padding: 6px 10px;
    border-radius: 12px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 11px;
    font-weight: 800;
    background-color: var(--accent-soft);
    border: 1px solid var(--accent-border);
    color: var(--accent-text);
    white-space: nowrap;
    flex-shrink: 0;
    cursor: pointer;
    transition: transform 0.1s ease, filter 0.15s ease;
  }

  .rest-chip:hover {
    filter: brightness(1.12);
  }

  .rest-chip:active {
    transform: scale(0.94);
  }

  .rest-chip.zero {
    background-color: rgba(245, 158, 11, 0.18);
    border-color: #fbbf24;
    color: #fde68a;
  }

  /* Setup & Color-Coded Olympic Plate Badges */
  .plate-row {
    margin-top: 10px;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }

  .setup-text {
    font-size: 11px;
    font-weight: 800;
    color: #f1f5f9;
    background-color: #1e293b;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid #334155;
  }

  .plate-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 900;
    border: 1px solid transparent;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
    letter-spacing: 0.01em;
  }

  .progression-row {
    margin-top: 8px;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }

  .progression-pill {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    border-radius: 9px;
    font-size: 11px;
    font-weight: 800;
  }

  .progression-pill.progressed {
    background-color: rgba(16, 185, 129, 0.18);
    border: 1px solid #34d399;
    color: #6ee7b7;
  }

  .progression-pill.build_reps {
    background-color: rgba(56, 189, 248, 0.18);
    border: 1px solid #38bdf8;
    color: #7dd3fc;
  }

  .progression-pill.hold {
    background-color: rgba(251, 191, 36, 0.18);
    border: 1px solid #fbbf24;
    color: #fde68a;
  }

  .progression-pill.deload {
    background-color: rgba(248, 113, 113, 0.18);
    border: 1px solid #f87171;
    color: #fca5a5;
  }

  .last-session-text {
    font-size: 11px;
    color: #94a3b8;
    font-weight: 700;
  }

  /* Set Logging Grid */
  .set-grid-header {
    display: grid;
    grid-template-columns: 44px 1fr 1fr 48px;
    gap: 6px;
    padding: 10px 12px 4px;
    font-size: 10px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #94a3b8;
    text-align: center;
  }

  .set-list {
    padding: 4px 10px 11px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .set-row {
    display: grid;
    grid-template-columns: 44px 1fr 1fr 48px;
    gap: 6px;
    align-items: center;
    padding: 6px;
    border-radius: 17px;
    background-color: #0b0f17;
    border: 1px solid #1e293b;
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }

  .set-row.completed {
    background-color: rgba(16, 185, 129, 0.14);
    border-color: #10b981;
  }

  .set-num-cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }

  .set-num-badge {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    background-color: #182030;
    border: 1px solid #334155;
    color: #f8fafc;
    font-size: 12px;
    font-weight: 900;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .set-row.completed .set-num-badge {
    background-color: rgba(16, 185, 129, 0.25);
    border-color: #34d399;
    color: #6ee7b7;
  }

  .live-pr-tag {
    margin-top: 2px;
    font-size: 9px;
    font-weight: 900;
    color: #fbbf24;
    letter-spacing: 0.04em;
  }

  /* High-Contrast Thumb-Friendly Stepper Control */
  .stepper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #161e2e;
    border: 1px solid #334155;
    border-radius: 13px;
    padding: 2px;
    min-width: 0;
  }

  .step-btn {
    width: 34px;
    height: 38px;
    border: none;
    border-radius: 10px;
    background-color: transparent;
    color: #cbd5e1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
  }

  .step-btn:hover {
    background-color: #243047;
    color: #ffffff;
  }

  .step-btn:active {
    transform: scale(0.9);
    background-color: #334155;
  }

  .step-value-box {
    flex: 1;
    min-width: 0;
    text-align: center;
  }

  .step-input {
    width: 100%;
    border: none;
    background: transparent;
    color: #ffffff;
    font-size: 15px;
    font-weight: 900;
    text-align: center;
    padding: 0;
    outline: none;
    -moz-appearance: textfield;
  }

  .step-input::-webkit-outer-spin-button,
  .step-input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  .bw-label {
    display: block;
    font-size: 13px;
    font-weight: 900;
    color: var(--accent-text);
    cursor: pointer;
    user-select: none;
  }

  .done-btn {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    border: 1px solid #334155;
    background-color: #161e2e;
    color: #64748b;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    margin: 0 auto;
    transition: all 0.14s ease;
  }

  .done-btn:active {
    transform: scale(0.9);
  }

  .done-btn.checked {
    background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
    border-color: #6ee7b7;
    color: #03150e;
    box-shadow: 0 0 16px rgba(16, 185, 129, 0.45);
  }

  /* Primary Finish & Save Button */
  .save-cta-btn {
    width: 100%;
    padding: 16px 20px;
    border-radius: 22px;
    border: 1px solid rgba(255, 255, 255, 0.25);
    background: var(--accent-gradient);
    color: #ffffff;
    font-size: 16px;
    font-weight: 900;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    cursor: pointer;
    box-shadow: 0 10px 28px var(--accent-shadow);
    margin-top: 4px;
    transition: transform 0.12s ease, box-shadow 0.25s ease;
  }

  .save-cta-btn:active {
    transform: scale(0.985);
  }

  /* Save Confirmation Banner */
  .saved-banner {
    border-radius: 18px;
    padding: 14px 16px;
    background-color: rgba(16, 185, 129, 0.18);
    border: 1px solid #34d399;
    color: #6ee7b7;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: 13px;
    font-weight: 800;
  }

  .saved-banner-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .banner-link-btn {
    padding: 6px 11px;
    border-radius: 10px;
    border: 1px solid #6ee7b7;
    background-color: #059669;
    color: #ffffff;
    font-size: 11px;
    font-weight: 800;
    cursor: pointer;
  }

  /* History Tab Styles */
  .history-header-card {
    border-radius: 24px;
    padding: 18px;
    background-color: #111622;
    border: 1px solid #263248;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .history-title {
    margin: 0;
    font-size: 19px;
    font-weight: 900;
    color: #ffffff;
  }

  .history-sub {
    margin: 3px 0 0;
    font-size: 12px;
    font-weight: 600;
    color: #94a3b8;
  }

  .export-btn {
    padding: 10px 14px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.25);
    background: var(--accent-gradient);
    color: #ffffff;
    font-size: 12px;
    font-weight: 800;
    box-shadow: 0 4px 14px var(--accent-shadow);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    flex-shrink: 0;
  }

  .export-btn:disabled {
    opacity: 0.4;
    box-shadow: none;
    cursor: not-allowed;
  }

  .export-btn:active:not(:disabled) {
    transform: scale(0.95);
  }

  .date-group {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .date-heading {
    margin: 4px 4px 0;
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: #94a3b8;
  }

  .history-card {
    border-radius: 22px;
    background-color: #111622;
    border: 1px solid #263248;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    padding: 15px;
  }

  .history-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 10px;
  }

  .history-badges {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 5px;
  }

  .workout-id-chip {
    padding: 3px 9px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 900;
    background-color: var(--accent-soft);
    color: var(--accent-text);
    border: 1px solid var(--accent-border);
  }

  .pr-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 9px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 900;
    background-color: rgba(245, 158, 11, 0.2);
    color: #fde68a;
    border: 1px solid #fbbf24;
  }

  .history-workout-name {
    margin: 0;
    font-size: 15px;
    font-weight: 900;
    color: #ffffff;
  }

  .history-metrics {
    margin: 5px 0 0;
    font-size: 12px;
    font-weight: 600;
    color: #cbd5e1;
  }

  .delete-btn {
    width: 36px;
    height: 36px;
    border-radius: 12px;
    border: 1px solid #334155;
    background-color: #182030;
    color: #94a3b8;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
  }

  .delete-btn:hover {
    color: #fca5a5;
    background-color: rgba(239, 68, 68, 0.2);
    border-color: #f87171;
  }

  .history-ex-list {
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px solid #1e293b;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .history-ex-name {
    font-size: 12px;
    font-weight: 800;
    color: #f8fafc;
    margin-bottom: 5px;
  }

  .history-sets-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 6px;
  }

  @media (min-width: 440px) {
    .history-sets-grid {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  .history-set-chip {
    padding: 6px 8px;
    border-radius: 11px;
    background-color: #0b0f17;
    border: 1px solid #263248;
    font-size: 11px;
    font-weight: 800;
    color: #f1f5f9;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .history-set-chip.pr {
    background-color: rgba(245, 158, 11, 0.18);
    border-color: #fbbf24;
    color: #fde68a;
  }

  .history-set-chip.skipped {
    opacity: 0.45;
  }

  .empty-state {
    border-radius: 24px;
    padding: 38px 20px;
    background-color: #111622;
    border: 1px solid #263248;
    text-align: center;
    color: #94a3b8;
  }

  .empty-state h3 {
    margin: 10px 0 6px;
    font-size: 16px;
    font-weight: 900;
    color: #ffffff;
  }

  .empty-state p {
    margin: 0;
    font-size: 13px;
    line-height: 1.5;
  }

  /* High-Contrast Dark Glass Bottom Navigation Bar */
  .bottom-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 30;
    background-color: rgba(11, 15, 23, 0.94);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-top: 1px solid #263248;
    box-shadow: 0 -6px 24px rgba(0, 0, 0, 0.55);
    padding: 8px 16px calc(8px + env(safe-area-inset-bottom, 0px));
  }

  .bottom-nav-inner {
    max-width: 560px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .nav-tab {
    border: none;
    background: transparent;
    color: #94a3b8;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    padding: 4px 0;
    cursor: pointer;
  }

  .nav-pill {
    padding: 6px 24px;
    border-radius: 999px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
  }

  .nav-tab.active .nav-pill {
    background: var(--accent-gradient);
    color: #ffffff;
    box-shadow: 0 4px 14px var(--accent-shadow);
  }

  .nav-label {
    font-size: 11px;
    font-weight: 800;
  }

  .nav-tab.active .nav-label {
    color: var(--accent-text);
  }

  .nav-count {
    font-size: 10px;
    font-weight: 900;
    padding: 1px 6px;
    border-radius: 999px;
    background-color: #1e293b;
    color: #f8fafc;
  }

  .nav-tab.active .nav-count {
    background-color: #07090e;
    color: #ffffff;
  }
`;

// ============================================================================
// TYPES & INTERFACES
// ============================================================================
type WorkoutId = 'A1' | 'B1' | 'A2' | 'B2';
type MainTab = 'WORKOUT' | 'HISTORY';
type ProgressionStatus = 'baseline' | 'progressed' | 'build_reps' | 'hold' | 'deload';

interface PlateToken {
  label: string;
  bg: string;
  fg: string;
  border: string;
}

interface ExerciseTemplate {
  id: string;
  name: string;
  sets: number;
  targetReps: string;
  defaultReps: number;
  restSeconds: number;
  defaultWeight: number;
  step: number;
  unit: 'lb' | 'lb/hand' | 'BW';
  setup: string;
}

interface WorkoutTemplate {
  id: WorkoutId;
  title: string;
  subtitle: string;
  exercises: ExerciseTemplate[];
}

interface SetLog {
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
}

interface RecordedSetLog extends SetLog {
  isPR: boolean;
}

interface RecordedExercise {
  id: string;
  name: string;
  setup: string;
  unit: 'lb' | 'lb/hand' | 'BW';
  sets: RecordedSetLog[];
}

interface WorkoutSession {
  id: string;
  workoutId: WorkoutId;
  workoutTitle: string;
  completedAt: string;
  durationSeconds: number;
  totalSetsCompleted: number;
  totalVolume: number;
  prCount: number;
  exercises: RecordedExercise[];
}

type WorkoutDraftMap = Record<string, SetLog[]>;
type AllDraftsState = Partial<Record<WorkoutId, WorkoutDraftMap>>;

interface RestTimerState {
  active: boolean;
  endTime: number;
  remaining: number;
  total: number;
  exerciseName: string;
}

interface ExerciseSuggestion {
  sets: SetLog[];
  status: ProgressionStatus;
  badgeText: string | null;
  lastSummary: string | null;
  estimated1RM: number | null;
  targetPercent: number | null;
}

// ============================================================================
// PROGRAM CONSTANTS & 45-MINUTE PPL WORKOUT DATA
// ============================================================================
const SESSION_TARGET_SECONDS = 45 * 60;
const STORAGE_HISTORY_KEY = 'ppl45_workout_history_v1';
const STORAGE_DRAFTS_KEY = 'ppl45_workout_drafts_v1';
const STORAGE_SOUND_KEY = 'ppl45_rest_sound_v1';

const WORKOUT_IDS: WorkoutId[] = ['A1', 'B1', 'A2', 'B2'];

const WORKOUT_PROGRAM: Record<WorkoutId, WorkoutTemplate> = {
  A1: {
    id: 'A1',
    title: 'Workout A1: Push + Squat',
    subtitle: 'Anterior Quads & Vertical Press',
    exercises: [
      {
        id: 'a1-ex1',
        name: 'Barbell Front Squat',
        sets: 4,
        targetReps: '6–8 reps',
        defaultReps: 6,
        restSeconds: 120,
        defaultWeight: 175,
        step: 10,
        unit: 'lb',
        setup: 'Bar + Blue, 2×White'
      },
      {
        id: 'a1-ex2',
        name: 'Standing Overhead Press',
        sets: 4,
        targetReps: '6–8 reps',
        defaultReps: 6,
        restSeconds: 90,
        defaultWeight: 105,
        step: 10,
        unit: 'lb',
        setup: 'Bar + Green, Red'
      },
      {
        id: 'a1-ex3',
        name: 'Superset A: DB Walking Lunge',
        sets: 4,
        targetReps: '12 reps',
        defaultReps: 12,
        restSeconds: 0,
        defaultWeight: 35,
        step: 5,
        unit: 'lb/hand',
        setup: '35 lb DBs'
      },
      {
        id: 'a1-ex4',
        name: 'Superset B: Deficit Push-Up',
        sets: 4,
        targetReps: '12–15 reps',
        defaultReps: 12,
        restSeconds: 75,
        defaultWeight: 0,
        step: 5,
        unit: 'BW',
        setup: 'Bodyweight'
      }
    ]
  },
  B1: {
    id: 'B1',
    title: 'Workout B1: Pull + Hinge',
    subtitle: 'Posterior Hamstrings & Vertical Pull',
    exercises: [
      {
        id: 'b1-ex1',
        name: 'Barbell Romanian Deadlift',
        sets: 4,
        targetReps: '6–8 reps',
        defaultReps: 6,
        restSeconds: 120,
        defaultWeight: 185,
        step: 10,
        unit: 'lb',
        setup: 'Bar + Blue, Green'
      },
      {
        id: 'b1-ex2',
        name: 'Weighted or Strict Pull-Ups',
        sets: 4,
        targetReps: '6–10 reps',
        defaultReps: 6,
        restSeconds: 90,
        defaultWeight: 0,
        step: 5,
        unit: 'BW',
        setup: 'Bodyweight'
      },
      {
        id: 'b1-ex3',
        name: 'Superset A: Single-Leg Glute Bridge',
        sets: 4,
        targetReps: '12/side',
        defaultReps: 12,
        restSeconds: 0,
        defaultWeight: 0,
        step: 5,
        unit: 'BW',
        setup: 'Bodyweight'
      },
      {
        id: 'b1-ex4',
        name: 'Superset B: Bent-Over DB Row',
        sets: 4,
        targetReps: '12 reps',
        defaultReps: 12,
        restSeconds: 75,
        defaultWeight: 45,
        step: 5,
        unit: 'lb/hand',
        setup: '45 lb DBs'
      }
    ]
  },
  A2: {
    id: 'A2',
    title: 'Workout A2: Push + Split',
    subtitle: 'Unilateral Quads & Incline Press',
    exercises: [
      {
        id: 'a2-ex1',
        name: 'DB Bulgarian Split Squat',
        sets: 4,
        targetReps: '8–10/leg',
        defaultReps: 8,
        restSeconds: 120,
        defaultWeight: 45,
        step: 5,
        unit: 'lb/hand',
        setup: '45 lb DBs'
      },
      {
        id: 'a2-ex2',
        name: 'Incline DB Bench Press',
        sets: 4,
        targetReps: '8–10 reps',
        defaultReps: 8,
        restSeconds: 90,
        defaultWeight: 60,
        step: 5,
        unit: 'lb/hand',
        setup: '60 lb DBs'
      },
      {
        id: 'a2-ex3',
        name: 'Superset A: DB Goblet Squat',
        sets: 4,
        targetReps: '12 reps',
        defaultReps: 12,
        restSeconds: 0,
        defaultWeight: 55,
        step: 5,
        unit: 'lb',
        setup: '55 lb single DB'
      },
      {
        id: 'a2-ex4',
        name: 'Superset B: DB Lateral Raise',
        sets: 4,
        targetReps: '15 reps',
        defaultReps: 15,
        restSeconds: 75,
        defaultWeight: 15,
        step: 2.5,
        unit: 'lb/hand',
        setup: '15 lb DBs'
      }
    ]
  },
  B2: {
    id: 'B2',
    title: 'Workout B2: Pull + Power',
    subtitle: 'Explosive Pull & Mid-Back Row',
    exercises: [
      {
        id: 'b2-ex1',
        name: 'Hang Power Clean',
        sets: 4,
        targetReps: '4–5 reps',
        defaultReps: 4,
        restSeconds: 120,
        defaultWeight: 145,
        step: 10,
        unit: 'lb',
        setup: 'Bar + Blue, Red'
      },
      {
        id: 'b2-ex2',
        name: 'Chest-Supported DB Row',
        sets: 4,
        targetReps: '8–10 reps',
        defaultReps: 8,
        restSeconds: 90,
        defaultWeight: 55,
        step: 5,
        unit: 'lb/hand',
        setup: '55 lb DBs'
      },
      {
        id: 'b2-ex3',
        name: 'Superset A: Staggered DB RDL',
        sets: 4,
        targetReps: '12 reps',
        defaultReps: 12,
        restSeconds: 0,
        defaultWeight: 40,
        step: 5,
        unit: 'lb/hand',
        setup: '40 lb DBs'
      },
      {
        id: 'b2-ex4',
        name: 'Superset B: DB Rear Delt Fly',
        sets: 4,
        targetReps: '12 reps',
        defaultReps: 12,
        restSeconds: 75,
        defaultWeight: 15,
        step: 2.5,
        unit: 'lb/hand',
        setup: '15 lb DBs'
      }
    ]
  }
};

// ============================================================================
// BUILT-IN INLINE SVG ICONS (ZERO EXTERNAL PACKAGE DEPENDENCIES)
// ============================================================================
interface IconProps {
  size?: number;
}

function IconDumbbell({ size = 20 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.5 6.5h11" />
      <path d="M6.5 17.5h11" />
      <path d="M3 10v4" />
      <path d="M21 10v4" />
      <rect x="5" y="7" width="3" height="10" rx="1" />
      <rect x="16" y="7" width="3" height="10" rx="1" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  );
}

function IconHistory({ size = 20 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </svg>
  );
}

function IconTimer({ size = 16 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="10" y1="2" x2="14" y2="2" />
      <line x1="12" y1="14" x2="15" y2="11" />
      <circle cx="12" cy="14" r="8" />
    </svg>
  );
}

function IconPlay({ size = 14 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="6 4 20 12 6 20 6 4" />
    </svg>
  );
}

function IconPause({ size = 14 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function IconReset({ size = 14 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function IconMinus({ size = 16 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconPlus({ size = 16 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function IconCheck({ size = 18 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function IconDownload({ size = 16 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function IconTrash({ size = 16 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function IconTrophy({ size = 13 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

function IconSkip({ size = 14 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 4 15 12 5 20 5 4" />
      <line x1="19" y1="5" x2="19" y2="19" />
    </svg>
  );
}

function IconVolumeOn({ size = 14 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function IconVolumeMuted({ size = 14 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function IconBell({ size = 12 }: IconProps): React.JSX.Element {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

// ============================================================================
// WEB AUDIO API CHIME ENGINE (UNLOCKS ON USER GESTURE FOR MOBILE BROWSERS)
// ============================================================================
let sharedAudioContext: AudioContext | null = null;

function getOrUnlockAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === 'suspended') {
    sharedAudioContext.resume().catch(() => {
      // Ignore resume errors before user gesture
    });
  }
  return sharedAudioContext;
}

function playRestCompleteChime(): void {
  const ctx = getOrUnlockAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  // Ascending C5 -> E5 -> G5 harmonic chime sequence
  const notes = [
    { freq: 523.25, start: 0, duration: 0.42 },
    { freq: 659.25, start: 0.16, duration: 0.46 },
    { freq: 783.99, start: 0.32, duration: 0.68 }
  ];

  notes.forEach(({ freq, start, duration }) => {
    const startTime = now + start;
    const stopTime = startTime + duration;

    const primaryOsc = ctx.createOscillator();
    const harmonicOsc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    primaryOsc.type = 'sine';
    primaryOsc.frequency.setValueAtTime(freq, startTime);

    harmonicOsc.type = 'triangle';
    harmonicOsc.frequency.setValueAtTime(freq * 2, startTime);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, startTime);
    harmonicGain.gain.exponentialRampToValueAtTime(0.001, stopTime);

    gainNode.gain.setValueAtTime(0.001, startTime);
    gainNode.gain.linearRampToValueAtTime(0.32, startTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.0008, stopTime);

    primaryOsc.connect(gainNode);
    harmonicOsc.connect(harmonicGain);
    harmonicGain.connect(gainNode);
    gainNode.connect(ctx.destination);

    primaryOsc.start(startTime);
    harmonicOsc.start(startTime);
    primaryOsc.stop(stopTime + 0.02);
    harmonicOsc.stop(stopTime + 0.02);
  });
}

// ============================================================================
// HELPER UTILITIES
// ============================================================================
function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function parsePlateBadges(setup: string): PlateToken[] {
  const tokens: PlateToken[] = [];
  const matches = setup.match(/(\d+\s*[×x]\s*)?(Blue|Yellow|Green|White|Red)/gi);
  if (!matches) return tokens;

  matches.forEach((raw) => {
    const lower = raw.toLowerCase();
    if (lower.includes('blue')) {
      tokens.push({
        label: raw,
        bg: '#2563eb',
        fg: '#ffffff',
        border: '#60a5fa'
      });
    } else if (lower.includes('yellow')) {
      tokens.push({
        label: raw,
        bg: '#eab308',
        fg: '#0f172a',
        border: '#fde047'
      });
    } else if (lower.includes('green')) {
      tokens.push({
        label: raw,
        bg: '#16a34a',
        fg: '#ffffff',
        border: '#4ade80'
      });
    } else if (lower.includes('white')) {
      tokens.push({
        label: raw,
        bg: '#f8fafc',
        fg: '#0f172a',
        border: '#94a3b8'
      });
    } else if (lower.includes('red')) {
      tokens.push({
        label: raw,
        bg: '#dc2626',
        fg: '#ffffff',
        border: '#f87171'
      });
    }
  });

  return tokens;
}

function parseRepRange(targetReps: string): { min: number; max: number } {
  const rangeMatch = targetReps.match(/(\d+)\s*[-–]\s*(\d+)/);
  if (rangeMatch) {
    return {
      min: parseInt(rangeMatch[1], 10),
      max: parseInt(rangeMatch[2], 10)
    };
  }
  const singleMatch = targetReps.match(/(\d+)/);
  const val = singleMatch ? parseInt(singleMatch[1], 10) : 8;
  return { min: val, max: val };
}

function formatDynamicSetup(ex: ExerciseTemplate, weight: number): string {
  if (ex.unit === 'BW') {
    return weight > 0 ? `Bodyweight + ${weight} lb` : 'Bodyweight';
  }

  if (ex.setup.startsWith('Bar')) {
    if (weight <= 45) return 'Bar';
    let perSide = (weight - 45) / 2;
    const plateCatalog: Array<{ weight: number; label: string }> = [
      { weight: 45, label: 'Blue' },
      { weight: 35, label: 'Yellow' },
      { weight: 25, label: 'Green' },
      { weight: 10, label: 'White' },
      { weight: 5, label: 'Red' },
      { weight: 2.5, label: '2.5 lb' }
    ];

    const parts: string[] = [];
    plateCatalog.forEach((plate) => {
      const count = Math.floor((perSide + 0.001) / plate.weight);
      if (count > 0) {
        parts.push(count > 1 ? `${count}×${plate.label}` : plate.label);
        perSide = Math.round((perSide - count * plate.weight) * 100) / 100;
      }
    });

    return parts.length > 0 ? `Bar + ${parts.join(', ')}` : 'Bar';
  }

  if (ex.id === 'a2-ex3') {
    return `${weight} lb single DB`;
  }

  return `${weight} lb DBs`;
}

function calculateExerciseSuggestion(
  ex: ExerciseTemplate,
  prevExercise?: RecordedExercise
): ExerciseSuggestion {
  const { min, max } = parseRepRange(ex.targetReps);
  const baselineSets: SetLog[] = Array.from({ length: ex.sets }, (_, idx) => ({
    setNumber: idx + 1,
    weight: ex.defaultWeight,
    reps: ex.defaultReps,
    completed: false
  }));

  if (!prevExercise) {
    return {
      sets: baselineSets,
      status: 'baseline',
      badgeText: null,
      lastSummary: null,
      estimated1RM: null,
      targetPercent: null
    };
  }

  const completedSets = prevExercise.sets.filter((s) => s.completed && s.reps > 0);
  if (completedSets.length === 0) {
    return {
      sets: baselineSets,
      status: 'baseline',
      badgeText: null,
      lastSummary: null,
      estimated1RM: null,
      targetPercent: null
    };
  }

  const prevTopWeight = Math.max(...completedSets.map((s) => s.weight));
  const repsSummary = prevExercise.sets
    .slice(0, ex.sets)
    .map((s) => (s.completed ? `${s.reps}` : '0'))
    .join(', ');
  const weightLabel =
    ex.unit === 'BW'
      ? prevTopWeight > 0
        ? `BW+${prevTopWeight} lb`
        : 'BW'
      : `${prevTopWeight} lb`;
  const lastSummary = `Last: ${weightLabel} × ${repsSummary}`;

  // Pure bodyweight movements (0 lb external load) progress by +5 lb once hitting max reps
  if (ex.unit === 'BW' && prevTopWeight === 0) {
    const prescribedPrevSets = prevExercise.sets.slice(0, ex.sets);
    const allHitMax =
      prescribedPrevSets.length === ex.sets &&
      prescribedPrevSets.every((s) => s.completed && s.reps >= max);

    if (allHitMax) {
      return {
        sets: Array.from({ length: ex.sets }, (_, idx) => ({
          setNumber: idx + 1,
          weight: ex.step,
          reps: min,
          completed: false
        })),
        status: 'progressed',
        badgeText: `Hit ${ex.sets}×${max} BW → Add +${ex.step} lb`,
        lastSummary,
        estimated1RM: null,
        targetPercent: null
      };
    }

    return {
      sets: Array.from({ length: ex.sets }, (_, idx) => {
        const prevReps = prescribedPrevSets[idx]?.reps ?? min;
        return {
          setNumber: idx + 1,
          weight: 0,
          reps: Math.min(max, Math.max(min, prevReps + 1)),
          completed: false
        };
      }),
      status: 'build_reps',
      badgeText: `Bodyweight • Target ${ex.sets}×${max}`,
      lastSummary,
      estimated1RM: null,
      targetPercent: null
    };
  }

  // 1. Determine Estimated 1RM from recorded weight & reps assuming RPE 8 (2 RIR)
  // Epley formula with 2 reps in reserve: e1RM = Weight * (1 + (Reps + 2) / 30)
  const rawE1RM = Math.max(
    ...completedSets.map((s) => s.weight * (1 + (s.reps + 2) / 30))
  );
  const estimated1RM = Math.round(rawE1RM);

  // 2. Calculate new working weight from Estimated 1RM for target reps at RPE 8 (2 RIR)
  const targetIntensity = 1 / (1 + (ex.defaultReps + 2) / 30);
  const targetPercent = Math.round(targetIntensity * 100);
  const rawTargetWeight = rawE1RM * targetIntensity;

  // Round to nearest 10 lb barbell increment (5 lb plates/side) or dumbbell step
  const isBarbell = ex.setup.startsWith('Bar');
  const nextWeight = isBarbell
    ? Math.max(45, Math.round((rawTargetWeight - 45) / 10) * 10 + 45)
    : Math.max(ex.step, Math.round(rawTargetWeight / ex.step) * ex.step);

  const unitSuffix = ex.unit === 'lb/hand' ? ' lb/hand' : ' lb';
  const status: ProgressionStatus =
    nextWeight > prevTopWeight
      ? 'progressed'
      : nextWeight < prevTopWeight
      ? 'deload'
      : 'build_reps';

  return {
    sets: Array.from({ length: ex.sets }, (_, idx) => ({
      setNumber: idx + 1,
      weight: nextWeight,
      reps: ex.defaultReps,
      completed: false
    })),
    status,
    badgeText: `Est. 1RM: ${estimated1RM} lb (RPE 8) • ${targetPercent}% → ${nextWeight}${unitSuffix}`,
    lastSummary,
    estimated1RM,
    targetPercent
  };
}

function buildInitialDraft(
  workoutId: WorkoutId,
  historySessions: WorkoutSession[]
): WorkoutDraftMap {
  const workout = WORKOUT_PROGRAM[workoutId];
  const matching = historySessions
    .filter((s) => s.workoutId === workoutId)
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
  const previousSession = matching[0] ?? null;

  const draft: WorkoutDraftMap = {};
  workout.exercises.forEach((ex) => {
    const prevExercise = previousSession?.exercises.find((item) => item.id === ex.id);
    draft[ex.id] = calculateExerciseSuggestion(ex, prevExercise).sets;
  });

  return draft;
}

function loadHistoryFromStorage(): WorkoutSession[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WorkoutSession[]) : [];
  } catch {
    return [];
  }
}

function loadDraftsFromStorage(): AllDraftsState {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_DRAFTS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? (parsed as AllDraftsState) : {};
  } catch {
    return {};
  }
}

function loadSoundPrefFromStorage(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(STORAGE_SOUND_KEY);
    if (raw === null) return true;
    return raw === 'true';
  } catch {
    return true;
  }
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export function App(): React.JSX.Element {
  // Persisted State
  const [sessions, setSessions] = useState<WorkoutSession[]>(() => loadHistoryFromStorage());
  const [drafts, setDrafts] = useState<AllDraftsState>(() => loadDraftsFromStorage());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundPrefFromStorage());

  // Navigation State
  const [mainTab, setMainTab] = useState<MainTab>('WORKOUT');
  const [selectedWorkoutId, setSelectedWorkoutId] = useState<WorkoutId>('A1');

  // 45:00 Session Countdown Timer State
  const [sessionRemaining, setSessionRemaining] = useState<number>(SESSION_TARGET_SECONDS);
  const [sessionRunning, setSessionRunning] = useState<boolean>(false);
  const sessionIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Automatic Rest Timer Banner State (Wall-Clock Tracked)
  const [restTimer, setRestTimer] = useState<RestTimerState>({
    active: false,
    endTime: 0,
    remaining: 0,
    total: 0,
    exerciseName: ''
  });
  const restIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const soundEnabledRef = useRef<boolean>(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    try {
      window.localStorage.setItem(STORAGE_SOUND_KEY, String(soundEnabled));
    } catch {
      // Ignore storage quota errors
    }
  }, [soundEnabled]);

  // Superset 0s Notice, Rest Complete Banner & Save Confirmation Banner State
  const [supersetNotice, setSupersetNotice] = useState<boolean>(false);
  const [restCompleteExercise, setRestCompleteExercise] = useState<string | null>(null);
  const [savedBannerText, setSavedBannerText] = useState<string | null>(null);

  // Persist history and active drafts to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(sessions));
    } catch {
      // Ignore storage quota errors
    }
  }, [sessions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_DRAFTS_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore storage quota errors
    }
  }, [drafts]);

  // Clear superset 0s transition banner after 3 seconds
  useEffect(() => {
    if (!supersetNotice) return;
    const timer = window.setTimeout(() => setSupersetNotice(false), 3000);
    return () => window.clearTimeout(timer);
  }, [supersetNotice]);

  // 45:00 Session Countdown Effect
  useEffect(() => {
    if (!sessionRunning) {
      if (sessionIntervalRef.current !== null) {
        clearInterval(sessionIntervalRef.current);
        sessionIntervalRef.current = null;
      }
      return;
    }

    sessionIntervalRef.current = setInterval(() => {
      setSessionRemaining((prev) => prev - 1);
    }, 1000);

    return () => {
      if (sessionIntervalRef.current !== null) {
        clearInterval(sessionIntervalRef.current);
        sessionIntervalRef.current = null;
      }
    };
  }, [sessionRunning]);

  // Automatic Rest Countdown Effect (200ms wall-clock poll for lock-screen accuracy)
  useEffect(() => {
    if (!restTimer.active) {
      if (restIntervalRef.current !== null) {
        clearInterval(restIntervalRef.current);
        restIntervalRef.current = null;
      }
      return;
    }

    const tick = (): void => {
      setRestTimer((prev) => {
        if (!prev.active) return prev;
        const msLeft = prev.endTime - Date.now();
        if (msLeft <= 0) {
          if (soundEnabledRef.current) {
            playRestCompleteChime();
          }
          if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
            try {
              navigator.vibrate([250, 120, 250, 120, 400]);
            } catch {
              // Ignore unsupported vibration
            }
          }
          setRestCompleteExercise(prev.exerciseName);
          return { active: false, endTime: 0, remaining: 0, total: 0, exerciseName: '' };
        }
        const secsLeft = Math.ceil(msLeft / 1000);
        if (secsLeft === prev.remaining) return prev;
        return { ...prev, remaining: secsLeft };
      });
    };

    tick();
    restIntervalRef.current = setInterval(tick, 200);

    return () => {
      if (restIntervalRef.current !== null) {
        clearInterval(restIntervalRef.current);
        restIntervalRef.current = null;
      }
    };
  }, [restTimer.active]);

  // Active workout template & current draft
  const activeWorkout: WorkoutTemplate = WORKOUT_PROGRAM[selectedWorkoutId];

  const exerciseSuggestions = useMemo((): Record<string, ExerciseSuggestion> => {
    const matching = sessions
      .filter((s) => s.workoutId === selectedWorkoutId)
      .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
    const previousSession = matching[0] ?? null;

    const map: Record<string, ExerciseSuggestion> = {};
    activeWorkout.exercises.forEach((ex) => {
      const prevExercise = previousSession?.exercises.find((item) => item.id === ex.id);
      map[ex.id] = calculateExerciseSuggestion(ex, prevExercise);
    });
    return map;
  }, [activeWorkout, selectedWorkoutId, sessions]);

  const currentDraft: WorkoutDraftMap = useMemo(() => {
    if (drafts[selectedWorkoutId]) {
      return drafts[selectedWorkoutId] as WorkoutDraftMap;
    }
    const generated: WorkoutDraftMap = {};
    activeWorkout.exercises.forEach((ex) => {
      generated[ex.id] = exerciseSuggestions[ex.id]?.sets ?? [];
    });
    return generated;
  }, [activeWorkout, drafts, exerciseSuggestions, selectedWorkoutId]);

  // Historical bests per exercise for PR detection
  const historicalRecords = useMemo(() => {
    const recordMap: Record<string, { maxWeight: number; maxSetVolume: number }> = {};
    sessions.forEach((sess) => {
      sess.exercises.forEach((ex) => {
        ex.sets.forEach((s) => {
          if (s.completed) {
            const setVol = s.weight * s.reps;
            const existing = recordMap[ex.id] ?? { maxWeight: 0, maxSetVolume: 0 };
            recordMap[ex.id] = {
              maxWeight: Math.max(existing.maxWeight, s.weight),
              maxSetVolume: Math.max(existing.maxSetVolume, setVol)
            };
          }
        });
      });
    });
    return recordMap;
  }, [sessions]);

  // Progress stats for active workout
  const progressStats = useMemo(() => {
    let completedSets = 0;
    let totalSets = 0;
    let totalVolume = 0;

    activeWorkout.exercises.forEach((ex) => {
      const sets = currentDraft[ex.id] ?? [];
      sets.forEach((s) => {
        totalSets += 1;
        if (s.completed) {
          completedSets += 1;
          totalVolume += s.weight * s.reps;
        }
      });
    });

    return { completedSets, totalSets, totalVolume };
  }, [activeWorkout, currentDraft]);

  // Check if a set represents a new Personal Record
  const checkSetIsPR = (ex: ExerciseTemplate, setRow: SetLog): boolean => {
    const prevRec = historicalRecords[ex.id];
    const setVol = setRow.weight * setRow.reps;
    if (prevRec) {
      return (
        (setRow.weight > 0 && setRow.weight > prevRec.maxWeight) ||
        (setVol > 0 && setVol > prevRec.maxSetVolume)
      );
    }
    return setRow.weight > ex.defaultWeight;
  };

  // Mutate weight or reps for a specific set
  const updateSetField = (
    workoutId: WorkoutId,
    exerciseId: string,
    setIndex: number,
    field: 'weight' | 'reps',
    rawValue: number
  ): void => {
    const safeVal = Number.isFinite(rawValue) ? Math.max(0, rawValue) : 0;
    setDrafts((prev) => {
      const base = prev[workoutId] ?? buildInitialDraft(workoutId, sessions);
      const list = base[exerciseId] ?? [];
      const updated = list.map((s, i) =>
        i === setIndex ? { ...s, [field]: safeVal } : s
      );
      return {
        ...prev,
        [workoutId]: {
          ...base,
          [exerciseId]: updated
        }
      };
    });
  };

  // Start or restart rest timer for a given exercise
  const startExerciseRestTimer = (exercise: ExerciseTemplate): void => {
    if (soundEnabledRef.current) {
      getOrUnlockAudioContext();
    }
    setRestCompleteExercise(null);

    if (exercise.restSeconds > 0) {
      setSupersetNotice(false);
      setRestTimer({
        active: true,
        endTime: Date.now() + exercise.restSeconds * 1000,
        remaining: exercise.restSeconds,
        total: exercise.restSeconds,
        exerciseName: exercise.name
      });
    } else {
      setRestTimer({ active: false, endTime: 0, remaining: 0, total: 0, exerciseName: '' });
      setSupersetNotice(true);
    }
  };

  // Toggle set completion & trigger rest countdown or 0s superset notice
  const toggleSetComplete = (
    workoutId: WorkoutId,
    exercise: ExerciseTemplate,
    setIndex: number
  ): void => {
    // Unlock mobile Web Audio immediately inside the tap event handler
    if (soundEnabledRef.current) {
      getOrUnlockAudioContext();
    }

    const base = drafts[workoutId] ?? buildInitialDraft(workoutId, sessions);
    const list = base[exercise.id] ?? [];
    const target = list[setIndex];
    if (!target) return;

    const nextCompleted = !target.completed;

    // Auto-start 45:00 countdown when first set is checked off
    if (nextCompleted && !sessionRunning && sessionRemaining === SESSION_TARGET_SECONDS) {
      setSessionRunning(true);
    }

    if (nextCompleted) {
      startExerciseRestTimer(exercise);
    }

    const updated = list.map((s, i) =>
      i === setIndex ? { ...s, completed: nextCompleted } : s
    );

    setDrafts((prev) => ({
      ...prev,
      [workoutId]: {
        ...base,
        [exercise.id]: updated
      }
    }));
  };

  const resetWorkoutDraft = (workoutId: WorkoutId): void => {
    setDrafts((prev) => ({
      ...prev,
      [workoutId]: buildInitialDraft(workoutId, sessions)
    }));
    setRestTimer({ active: false, endTime: 0, remaining: 0, total: 0, exerciseName: '' });
    setRestCompleteExercise(null);
    setSupersetNotice(false);
  };

  // Finish & Save Workout to localStorage
  const handleFinishAndSave = (): void => {
    const elapsedSeconds = SESSION_TARGET_SECONDS - sessionRemaining;
    const durationSeconds = elapsedSeconds > 0 ? elapsedSeconds : SESSION_TARGET_SECONDS;

    let totalSetsCompleted = 0;
    let totalVolume = 0;
    let prCount = 0;

    const recordedExercises: RecordedExercise[] = activeWorkout.exercises.map((ex) => {
      const sets = (currentDraft[ex.id] ?? []).map((s): RecordedSetLog => {
        const isPR = s.completed && checkSetIsPR(ex, s);
        if (s.completed) {
          totalSetsCompleted += 1;
          totalVolume += s.weight * s.reps;
          if (isPR) prCount += 1;
        }
        return {
          setNumber: s.setNumber,
          weight: s.weight,
          reps: s.reps,
          completed: s.completed,
          isPR
        };
      });

      return {
        id: ex.id,
        name: ex.name,
        setup: ex.setup,
        unit: ex.unit,
        sets
      };
    });

    const newSession: WorkoutSession = {
      id: `ppl45-${Date.now()}`,
      workoutId: activeWorkout.id,
      workoutTitle: activeWorkout.title,
      completedAt: new Date().toISOString(),
      durationSeconds,
      totalSetsCompleted,
      totalVolume,
      prCount,
      exercises: recordedExercises
    };

    const updatedSessions = [newSession, ...sessions];
    setSessions(updatedSessions);

    // Automatically calculate next session's suggested weights & reps from this session
    setDrafts((prev) => ({
      ...prev,
      [activeWorkout.id]: buildInitialDraft(activeWorkout.id, updatedSessions)
    }));

    setSessionRunning(false);
    setSessionRemaining(SESSION_TARGET_SECONDS);
    setRestTimer({ active: false, endTime: 0, remaining: 0, total: 0, exerciseName: '' });
    setRestCompleteExercise(null);
    setSupersetNotice(false);

    setSavedBannerText(
      prCount > 0
        ? `Saved ${activeWorkout.id} (${totalSetsCompleted} sets, ${prCount} new PR${
            prCount > 1 ? 's' : ''
          }!)`
        : `Saved ${activeWorkout.id} (${totalSetsCompleted} sets logged)`
    );
  };

  const handleDeleteSession = (id: string): void => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const handleExportCSV = (): void => {
    if (sessions.length === 0) return;

    const headers = [
      'Date',
      'Workout',
      'Duration (min)',
      'Exercise',
      'Set',
      'Weight',
      'Unit',
      'Reps',
      'Completed',
      'PR'
    ];

    const rows: string[] = [];
    sessions.forEach((sess) => {
      const dateStr = new Date(sess.completedAt).toLocaleDateString('en-US');
      const mins = Math.max(1, Math.round(sess.durationSeconds / 60));
      sess.exercises.forEach((ex) => {
        ex.sets.forEach((s) => {
          rows.push(
            [
              `"${dateStr}"`,
              `"${sess.workoutId}"`,
              String(mins),
              `"${ex.name}"`,
              String(s.setNumber),
              String(s.weight),
              `"${ex.unit}"`,
              String(s.reps),
              s.completed ? 'Yes' : 'No',
              s.isPR ? 'PR' : ''
            ].join(',')
          );
        });
      });
    });

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `PPL45_History_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Group history sessions by date
  const groupedHistory = useMemo((): Array<[string, WorkoutSession[]]> => {
    const groups: Record<string, WorkoutSession[]> = {};
    sessions.forEach((sess) => {
      const dateKey = new Date(sess.completedAt).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(sess);
    });
    return Object.entries(groups);
  }, [sessions]);

  const isOvertime = sessionRemaining < 0;
  const formattedClock = isOvertime
    ? `+${formatClock(Math.abs(sessionRemaining))}`
    : formatClock(sessionRemaining);

  // ==========================================================================
  // RENDER
  // ==========================================================================
  return (
    <div className="app-shell" data-workout={selectedWorkoutId}>
      <style>{EMBEDDED_CSS}</style>

      {/* ====================================================================
          STICKY TOP APP BAR + 45:00 COUNTDOWN CLOCK
         ==================================================================== */}
      <header className="top-bar">
        <div className="top-bar-inner">
          <div className="brand-group">
            <div className="brand-icon">
              <IconDumbbell size={20} />
            </div>
            <div>
              <h1 className="brand-title">PPL 45</h1>
              <p className="brand-sub">Club Fit Briarcliff • 4-Day Split</p>
            </div>
          </div>

          <div className="header-controls">
            {/* Chime Mute Toggle & Test Button */}
            <div className="audio-pill">
              <button
                type="button"
                className={`timer-icon-btn ${!soundEnabled ? 'muted' : ''}`}
                onClick={() => {
                  const next = !soundEnabled;
                  setSoundEnabled(next);
                  if (next) {
                    getOrUnlockAudioContext();
                  }
                }}
                aria-label={soundEnabled ? 'Mute rest chime' : 'Unmute rest chime'}
                title={soundEnabled ? 'Rest Chime On (Tap to Mute)' : 'Rest Chime Muted (Tap to Unmute)'}
              >
                {soundEnabled ? <IconVolumeOn size={14} /> : <IconVolumeMuted size={14} />}
              </button>

              <button
                type="button"
                className="audio-test-btn"
                onClick={() => {
                  if (!soundEnabled) {
                    setSoundEnabled(true);
                  }
                  playRestCompleteChime();
                }}
                aria-label="Test rest complete chime"
                title="Test Rest Chime"
              >
                <IconBell size={12} />
                Test
              </button>
            </div>

            {/* 45:00 Working Session Clock */}
            <div
              className={`session-timer-pill ${
                isOvertime ? 'overtime' : sessionRunning ? 'running' : ''
              }`}
            >
              <div className="clock-readout" title="45:00 Working Session Countdown">
                <IconTimer size={15} />
                <span>{formattedClock}</span>
              </div>

              <button
                type="button"
                className="timer-icon-btn primary"
                onClick={() => setSessionRunning((r) => !r)}
                aria-label={sessionRunning ? 'Pause 45 minute timer' : 'Start 45 minute timer'}
              >
                {sessionRunning ? <IconPause size={13} /> : <IconPlay size={13} />}
              </button>

              <button
                type="button"
                className="timer-icon-btn"
                onClick={() => {
                  setSessionRunning(false);
                  setSessionRemaining(SESSION_TARGET_SECONDS);
                }}
                aria-label="Reset 45 minute timer"
                title="Reset 45:00 Clock"
              >
                <IconReset size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Automatic Rest Countdown Banner */}
        {restTimer.active && (
          <div className="rest-banner">
            <div className="rest-banner-inner">
              <div className="rest-info">
                <div className="rest-time-row">
                  <span className="rest-countdown">{formatClock(restTimer.remaining)}</span>
                  <span className="rest-tag">Rest Countdown</span>
                </div>
                <p className="rest-ex-name">{restTimer.exerciseName}</p>
              </div>

              <div className="rest-actions">
                <button
                  type="button"
                  className="rest-btn"
                  onClick={() =>
                    setRestTimer((prev) => {
                      const nextEnd = Math.max(Date.now() + 1000, prev.endTime - 15000);
                      const nextRem = Math.max(1, Math.ceil((nextEnd - Date.now()) / 1000));
                      return {
                        ...prev,
                        endTime: nextEnd,
                        remaining: nextRem
                      };
                    })
                  }
                >
                  -15s
                </button>
                <button
                  type="button"
                  className="rest-btn"
                  onClick={() =>
                    setRestTimer((prev) => ({
                      ...prev,
                      endTime: prev.endTime + 15000,
                      remaining: prev.remaining + 15,
                      total: prev.total + 15
                    }))
                  }
                >
                  +15s
                </button>
                <button
                  type="button"
                  className="rest-btn skip"
                  onClick={() =>
                    setRestTimer({
                      active: false,
                      endTime: 0,
                      remaining: 0,
                      total: 0,
                      exerciseName: ''
                    })
                  }
                >
                  <IconSkip size={13} />
                  Skip
                </button>
              </div>
            </div>

            <div className="rest-progress-track">
              <div
                className="rest-progress-fill"
                style={{
                  width: `${
                    restTimer.total > 0
                      ? Math.min(100, Math.round((restTimer.remaining / restTimer.total) * 100))
                      : 0
                  }%`
                }}
              />
            </div>
          </div>
        )}

        {/* Rest Complete Chime Banner */}
        {restCompleteExercise && !restTimer.active && (
          <div className="rest-complete-banner">
            <div className="rest-complete-inner">
              <span>Rest Complete — Time for Next Set! ({restCompleteExercise})</span>
              <button
                type="button"
                className="banner-link-btn"
                onClick={() => setRestCompleteExercise(null)}
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Superset 0s Transition Notice */}
        {supersetNotice && !restTimer.active && (
          <div className="superset-banner">
            Superset → Move immediately to B (0s rest)
          </div>
        )}
      </header>

      {/* ====================================================================
          MAIN CONTENT CONTAINER
         ==================================================================== */}
      <main className="main-container">
        {mainTab === 'WORKOUT' ? (
          <>
            {/* Save Confirmation Banner */}
            {savedBannerText && (
              <div className="saved-banner">
                <span>{savedBannerText}</span>
                <div className="saved-banner-actions">
                  <button
                    type="button"
                    className="banner-link-btn"
                    onClick={() => {
                      setSavedBannerText(null);
                      setMainTab('HISTORY');
                    }}
                  >
                    View History
                  </button>
                  <button
                    type="button"
                    className="banner-link-btn"
                    onClick={() => setSavedBannerText(null)}
                    aria-label="Dismiss confirmation"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* Workout Selector Pills (A1, B1, A2, B2) */}
            <div className="day-selector" role="tablist" aria-label="Choose workout day">
              {WORKOUT_IDS.map((wId) => {
                const isSelected = selectedWorkoutId === wId;
                return (
                  <button
                    key={wId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`day-pill ${isSelected ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedWorkoutId(wId);
                      setSavedBannerText(null);
                    }}
                  >
                    <div className="day-pill-id">{wId}</div>
                    <div className="day-pill-label">
                      {wId === 'A1' && 'Push+Squat'}
                      {wId === 'B1' && 'Pull+Hinge'}
                      {wId === 'A2' && 'Push+Split'}
                      {wId === 'B2' && 'Pull+Power'}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Workout Summary Card */}
            <section className="hero-card">
              <div className="hero-top">
                <div>
                  <span className="hero-badge">{activeWorkout.subtitle}</span>
                  <h2 className="hero-title">{activeWorkout.title}</h2>
                </div>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => resetWorkoutDraft(activeWorkout.id)}
                >
                  <IconReset size={12} />
                  Reset
                </button>
              </div>

              <div className="hero-stats">
                <div className="hero-stats-row">
                  <span>
                    Sets Completed:{' '}
                    <strong>
                      {progressStats.completedSets} / {progressStats.totalSets}
                    </strong>
                  </span>
                  <span>
                    Volume: <strong>{progressStats.totalVolume.toLocaleString()} lb</strong>
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        progressStats.totalSets > 0
                          ? Math.round(
                              (progressStats.completedSets / progressStats.totalSets) * 100
                            )
                          : 0
                      }%`
                    }}
                  />
                </div>
              </div>
            </section>

            {/* Exercise Cards */}
            {activeWorkout.exercises.map((exercise, exIdx) => {
              const sets = currentDraft[exercise.id] ?? [];
              const completedCount = sets.filter((s) => s.completed).length;
              const allDone = completedCount === exercise.sets;
              const activeWeight = sets[0]?.weight ?? exercise.defaultWeight;
              const dynamicSetup = formatDynamicSetup(exercise, activeWeight);
              const plateTokens = parsePlateBadges(dynamicSetup);
              const suggestion = exerciseSuggestions[exercise.id];
              const isSupersetA = exercise.name.startsWith('Superset A:');
              const isSupersetB = exercise.name.startsWith('Superset B:');

              return (
                <article
                  key={exercise.id}
                  className={`exercise-card ${allDone ? 'all-done' : ''}`}
                >
                  <div className="exercise-header">
                    <div className="exercise-title-row">
                      <div>
                        <div className="exercise-meta-top">
                          <span className="ex-index">0{exIdx + 1}</span>
                          {isSupersetA && <span className="superset-chip">SUPERSET A</span>}
                          {isSupersetB && <span className="superset-chip">SUPERSET B</span>}
                          <span className="ex-target-pill">
                            {exercise.sets} sets × {exercise.targetReps}
                          </span>
                        </div>
                        <h3 className="exercise-name">{exercise.name}</h3>
                      </div>

                      <button
                        type="button"
                        className={`rest-chip ${exercise.restSeconds === 0 ? 'zero' : ''}`}
                        onClick={() => startExerciseRestTimer(exercise)}
                        title="Tap to start rest timer manually"
                      >
                        {exercise.restSeconds === 0 ? '0s rest' : `${exercise.restSeconds}s rest`}
                      </button>
                    </div>

                    {/* Setup & Color-Coded Olympic Plate Badges */}
                    <div className="plate-row">
                      <span className="setup-text">{dynamicSetup}</span>
                      {plateTokens.map((token, idx) => (
                        <span
                          key={`${exercise.id}-plate-${idx}`}
                          className="plate-badge"
                          style={{
                            backgroundColor: token.bg,
                            color: token.fg,
                            borderColor: token.border
                          }}
                        >
                          {token.label}
                        </span>
                      ))}
                    </div>

                    {/* Double-Progression Suggestion & Previous Session Summary */}
                    {suggestion && suggestion.status !== 'baseline' && (
                      <div className="progression-row">
                        {suggestion.badgeText && (
                          <span className={`progression-pill ${suggestion.status}`}>
                            {suggestion.badgeText}
                          </span>
                        )}
                        {suggestion.lastSummary && (
                          <span className="last-session-text">{suggestion.lastSummary}</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Set Table Headers */}
                  <div className="set-grid-header">
                    <div>Set</div>
                    <div>{exercise.unit === 'BW' ? 'Load (BW / +lb)' : `Weight (${exercise.unit})`}</div>
                    <div>Reps</div>
                    <div>Done</div>
                  </div>

                  {/* 4 Interactive Set Rows */}
                  <div className="set-list">
                    {sets.map((setRow, sIdx) => {
                      const isPR = setRow.weight > 0 && checkSetIsPR(exercise, setRow);
                      const showBWText = exercise.unit === 'BW' && setRow.weight === 0;

                      return (
                        <div
                          key={setRow.setNumber}
                          className={`set-row ${setRow.completed ? 'completed' : ''}`}
                        >
                          {/* Set Number */}
                          <div className="set-num-cell">
                            <span className="set-num-badge">{setRow.setNumber}</span>
                            {isPR && <span className="live-pr-tag">PR</span>}
                          </div>

                          {/* Weight Stepper */}
                          <div className="stepper">
                            <button
                              type="button"
                              className="step-btn"
                              onClick={() =>
                                updateSetField(
                                  activeWorkout.id,
                                  exercise.id,
                                  sIdx,
                                  'weight',
                                  setRow.weight - exercise.step
                                )
                              }
                              aria-label="Decrease weight"
                            >
                              <IconMinus size={15} />
                            </button>

                            <div className="step-value-box">
                              {showBWText ? (
                                <span
                                  className="bw-label"
                                  onClick={() =>
                                    updateSetField(
                                      activeWorkout.id,
                                      exercise.id,
                                      sIdx,
                                      'weight',
                                      exercise.step
                                    )
                                  }
                                  title="Tap or press + to add weight"
                                >
                                  BW
                                </span>
                              ) : (
                                <input
                                  type="number"
                                  inputMode="decimal"
                                  step="any"
                                  className="step-input"
                                  value={setRow.weight}
                                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                    updateSetField(
                                      activeWorkout.id,
                                      exercise.id,
                                      sIdx,
                                      'weight',
                                      parseFloat(e.target.value)
                                    )
                                  }
                                  aria-label={`Set ${setRow.setNumber} weight`}
                                />
                              )}
                            </div>

                            <button
                              type="button"
                              className="step-btn"
                              onClick={() =>
                                updateSetField(
                                  activeWorkout.id,
                                  exercise.id,
                                  sIdx,
                                  'weight',
                                  setRow.weight + exercise.step
                                )
                              }
                              aria-label="Increase weight"
                            >
                              <IconPlus size={15} />
                            </button>
                          </div>

                          {/* Reps Stepper */}
                          <div className="stepper">
                            <button
                              type="button"
                              className="step-btn"
                              onClick={() =>
                                updateSetField(
                                  activeWorkout.id,
                                  exercise.id,
                                  sIdx,
                                  'reps',
                                  setRow.reps - 1
                                )
                              }
                              aria-label="Decrease reps"
                            >
                              <IconMinus size={14} />
                            </button>

                            <div className="step-value-box">
                              <input
                                type="number"
                                inputMode="numeric"
                                className="step-input"
                                value={setRow.reps}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                  updateSetField(
                                    activeWorkout.id,
                                    exercise.id,
                                    sIdx,
                                    'reps',
                                    parseInt(e.target.value, 10)
                                  )
                                }
                                aria-label={`Set ${setRow.setNumber} reps`}
                              />
                            </div>

                            <button
                              type="button"
                              className="step-btn"
                              onClick={() =>
                                updateSetField(
                                  activeWorkout.id,
                                  exercise.id,
                                  sIdx,
                                  'reps',
                                  setRow.reps + 1
                                )
                              }
                              aria-label="Increase reps"
                            >
                              <IconPlus size={14} />
                            </button>
                          </div>

                          {/* Done Toggle Button */}
                          <button
                            type="button"
                            className={`done-btn ${setRow.completed ? 'checked' : ''}`}
                            onClick={() =>
                              toggleSetComplete(activeWorkout.id, exercise, sIdx)
                            }
                            aria-label={`Mark set ${setRow.setNumber} complete`}
                          >
                            <IconCheck size={19} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}

            {/* Finish & Save Workout Button */}
            <button
              type="button"
              className="save-cta-btn"
              onClick={handleFinishAndSave}
            >
              <IconCheck size={20} />
              Finish & Save Workout
            </button>
          </>
        ) : (
          /* ==================================================================
              HISTORY TAB VIEW
             ================================================================== */
          <>
            <div className="history-header-card">
              <div>
                <h2 className="history-title">Workout History</h2>
                <p className="history-sub">
                  {sessions.length} completed session{sessions.length === 1 ? '' : 's'}
                </p>
              </div>
              <button
                type="button"
                className="export-btn"
                onClick={handleExportCSV}
                disabled={sessions.length === 0}
              >
                <IconDownload size={15} />
                Export CSV
              </button>
            </div>

            {groupedHistory.length === 0 ? (
              <div className="empty-state">
                <IconHistory size={32} />
                <h3>No Completed Workouts Yet</h3>
                <p>
                  Log your sets in Workout A1, B1, A2, or B2 and tap{' '}
                  <strong>Finish & Save Workout</strong> to track your progress and PRs here.
                </p>
              </div>
            ) : (
              groupedHistory.map(([dateLabel, daySessions]) => (
                <section key={dateLabel} className="date-group">
                  <h3 className="date-heading">{dateLabel}</h3>

                  {daySessions.map((sess) => {
                    const durationMins = Math.max(1, Math.round(sess.durationSeconds / 60));

                    return (
                      <article key={sess.id} className="history-card">
                        <div className="history-card-top">
                          <div>
                            <div className="history-badges">
                              <span className="workout-id-chip">{sess.workoutId}</span>
                              {sess.prCount > 0 && (
                                <span className="pr-badge">
                                  <IconTrophy size={12} />
                                  {sess.prCount} PR{sess.prCount > 1 ? 's' : ''}
                                </span>
                              )}
                            </div>
                            <h4 className="history-workout-name">{sess.workoutTitle}</h4>
                            <p className="history-metrics">
                              {durationMins} min • {sess.totalSetsCompleted} sets •{' '}
                              {sess.totalVolume.toLocaleString()} lb volume
                            </p>
                          </div>

                          <button
                            type="button"
                            className="delete-btn"
                            onClick={() => handleDeleteSession(sess.id)}
                            aria-label="Delete workout session"
                            title="Delete session"
                          >
                            <IconTrash size={16} />
                          </button>
                        </div>

                        <div className="history-ex-list">
                          {sess.exercises.map((ex) => (
                            <div key={ex.id}>
                              <div className="history-ex-name">{ex.name}</div>
                              <div className="history-sets-grid">
                                {ex.sets.map((s) => (
                                  <div
                                    key={s.setNumber}
                                    className={`history-set-chip ${
                                      s.isPR ? 'pr' : !s.completed ? 'skipped' : ''
                                    }`}
                                  >
                                    <span>S{s.setNumber}</span>
                                    <span>
                                      {ex.unit === 'BW' && s.weight === 0
                                        ? 'BW'
                                        : ex.unit === 'BW'
                                        ? `BW+${s.weight}lb`
                                        : `${s.weight}lb`}{' '}
                                      × {s.reps}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </article>
                    );
                  })}
                </section>
              ))
            )}
          </>
        )}
      </main>

      {/* ====================================================================
          MATERIAL 3 BOTTOM NAVIGATION BAR (WORKOUT / HISTORY)
         ==================================================================== */}
      <nav className="bottom-nav" aria-label="Main navigation">
        <div className="bottom-nav-inner">
          <button
            type="button"
            className={`nav-tab ${mainTab === 'WORKOUT' ? 'active' : ''}`}
            onClick={() => setMainTab('WORKOUT')}
          >
            <div className="nav-pill">
              <IconDumbbell size={18} />
            </div>
            <span className="nav-label">Workout</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${mainTab === 'HISTORY' ? 'active' : ''}`}
            onClick={() => setMainTab('HISTORY')}
          >
            <div className="nav-pill">
              <IconHistory size={18} />
              {sessions.length > 0 && <span className="nav-count">{sessions.length}</span>}
            </div>
            <span className="nav-label">History</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;