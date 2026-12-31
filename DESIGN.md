---
name: GNC College App
description: A dark college app with a purple glow, for parents and students.
colors:
  primary: '#7a45c4'
  primary-strong: '#6b35b5'
  primary-soft: '#33244f'
  accent: '#d3a6f5'
  ground: '#0a0c1f'
  surface: '#1d1d26'
  ink: '#ffffff'
  muted: '#b9bdd8'
  field-line: '#7c7f96'
  error: '#fca5a5'
  success: '#86efac'
typography:
  headline:
    fontFamily: 'Outfit Variable, Noto Sans Tamil Variable, system-ui, sans-serif'
    fontSize: '1.75rem'
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: 'Outfit Variable, Noto Sans Tamil Variable, system-ui, sans-serif'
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
    textColor: '{colors.ink}'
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

One dark theme on every screen: a night ground, a purple glow at the top
(`--glow`) and dark tiles. Purple fills buttons; the light purple `--color-accent`
is for links, focus rings, meters and the current page in the bottom bar. The
logo (`public/logo.png`) is used as supplied, never redrawn or recoloured. Red
and green only report status, always with words or a mark beside them.

Sign-in shows an original robot drawing over the glow, then a dark sheet with
both fields in one card.

## Typography

Outfit with Noto Sans Tamil. Only the greeting after sign-in is serif: Playfair
Display italic, with Noto Serif Tamil. The header actions use Kavivanar. Sentence case. Tamil gets a smaller heading size and
more line height.

## Layout

One column, at most 40rem, with a floating frosted-glass bottom bar: icons
only, a light purple pill that slides to the current page and a round blue "more"
button in the middle.

## Elevation & Depth

Dark tiles on the night ground with one soft shadow: `0 1px 3px rgb(0 0 0 / 0.4)`.

## Shapes

16px cards, 8px fields, pill buttons, round icon holders.

## Components

Tokens live in `src/styles/tokens.css`; shared pieces in `src/components`.

## Do's and Don'ts

- Do take colours, spacing and radii from the tokens.
- Do check every screen in Tamil at phone width.
- Don't put a card inside a card.
- Don't add a second action colour.
