# PitScript F1 Theme - Color Reference

This document explains the F1-inspired colors used in `pitscript-f1-theme.json`.

## Color Palette

| Syntax Element | Hex Color | F1 Team Inspiration | Token Scope |
|----------------|-----------|---------------------|-------------|
| **Keywords** (`sector`, `stint`, `lap`, `pit`, `boxbox`, `alternate`) | `#DC0000` | **Ferrari Red** | `keyword.control.pitscript` |
| **Types** (`pace`, `radio`, `flag`) | `#FF8700` | **McLaren Papaya Orange** | `storage.type.pitscript` |
| **Operators** (`=`, `+`, `-`, `*`, `/`, `==`, `!=`, `<`, `>`, etc.) | `#00D2BE` | **Mercedes Petronas Teal** | `keyword.operator.pitscript` |
| **Strings** (`"text"`) | `#006F62` | **Aston Martin Green** | `string.quoted.double.pitscript` |
| **Numbers** (`123`, `90`, etc.) | `#0090FF` | **Alpine Blue** | `constant.numeric.pitscript` |
| **Comments** (`// comment`) | `#00A0DE` | **Williams Light Blue** | `comment.line.double-slash.pitscript` |
| **Function Names** (pit declarations/calls) | `#0600EF` | **Red Bull Racing Blue** | `entity.name.function.pitscript` |
| **Booleans** (`green`, `red`) | `#ED1C24` | **Ferrari Rosso Corsa Red** | `constant.language.boolean.pitscript` |

## Editor Colors

| UI Element | Hex Color | Description |
|------------|-----------|-------------|
| Background | `#1E1E1E` | Dark gray |
| Foreground | `#D4D4D4` | Light gray text |

## How to Modify Colors

1. Open `pitscript-f1-theme.json`
2. Find the `scope` you want to change (use table above)
3. Update the `foreground` hex color
4. Save and reload the extension (F5 in dev host)

## Example Color Changes

**To change keywords to Mercedes Silver:**
```json
{
  "scope": "keyword.control.pitscript",
  "settings": {
    "foreground": "#C0C0C0",  // Silver instead of Ferrari Red
    "fontStyle": "bold"
  }
}
```

**To change types to Red Bull Yellow:**
```json
{
  "scope": "storage.type.pitscript",
  "settings": {
    "foreground": "#FCD700",  // Red Bull Yellow instead of McLaren Orange
    "fontStyle": "bold"
  }
}
```
