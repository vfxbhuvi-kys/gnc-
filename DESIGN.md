---
name: GNC College App
description: A clear blue-and-white college app for parents and students.
colors:
  primary: '#2e3794'
  primary-strong: '#232a75'
  primary-soft: '#e9ebf7'
  ground: '#f5f7fb'
  surface: '#ffffff'
  ink: '#111827'
  muted: '#4b5563'
  line: '#e5e7eb'
  field-line: '#6b7280'
  error: '#b91c1c'
  success: '#166534'
typography:
  headline:
    fontFamily: 'Inter Variable, Noto Sans Tamil Variable, system-ui, sans-serif'
    fontSize: '1.75rem'
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: 'Inter Variable, Noto Sans Tamil Variable, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.5
rounded:
  field: '8px'
  card: '16px'
  pill: '999px'
spacing:
  xs: '8px'
  sm: '12px'
  md: '16px'
  lg: '24px'
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.surface}'
    rounded: '{rounded.pill}'
    height: '48px'
  card:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.card}'
    padding: '16px'
---

# Design System: GNC College App

## Overview

The familiar college app, chosen on purpose, held to the standard of Google
Classroom (calm lists) and Google Pay (a simple home with large actions). A
family should see attendance first and reach anything else in one tap.

## Colors

The blue of the college logo carries the header and every action. The logo
(`public/logo.png`) is used as supplied, never redrawn or recoloured. Red and green only report status,
always with words or a mark beside them.

## Typography

Inter with Noto Sans Tamil. Sentence case. Tamil gets a smaller heading size and
more line height.

## Layout

One column, at most 40rem, with a fixed bottom tab bar. The blue header runs on
behind the first card of the dashboard.

## Elevation & Depth

White cards on a pale ground with one soft shadow: `0 1px 3px rgb(17 24 39 / 0.12)`.

## Shapes

16px cards, 8px fields, pill buttons, round icon holders.

## Components

Tokens live in `src/styles/tokens.css`; shared pieces in `src/components`.

## Do's and Don'ts

- Do take colours, spacing and radii from the tokens.
- Do check every screen in Tamil at phone width.
- Don't put a card inside a card.
- Don't add a second action colour.
