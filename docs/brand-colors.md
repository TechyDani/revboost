# RevBoost color palette

The six base colors supplied by the user are defined in `src/app/globals.css`:

| Token | Color | Role |
| --- | --- | --- |
| `--blue` | `#3864E8` | Primary actions, active controls and accents |
| `--orange` | `#FE8102` | Highlights, stickers and accents on dark backgrounds |
| `--midnight` | `#0B1020` | Dark sections, CTA strips and footer |
| `--pale` | `#F8F9FD` | Main page canvas and text on dark surfaces |
| `--ink` | `#101525` | Headings and primary copy |
| `--slate` | `#4D576E` | Secondary text on light surfaces |

Shared color-mix tokens derive blue/orange tints, borders, hover colors and inverse
secondary text from these base values. White remains available for form and paper
surfaces. Validation errors retain their semantic red treatment.

The home, services, work, about and contact styles use these tokens, along with
shared service-detail, project-detail, navigation, footer and film-player styles.
The previous green and lime interface colors have been removed. Portfolio media
and client brand colors within the artwork are preserved; surrounding website
frames and featured sections follow the site palette.

Core contrast pairs: pale on blue 4.80:1; ink on orange 7.23:1; slate on pale
6.87:1; pale on midnight 17.99:1; orange on midnight 7.53:1. Small blue labels on
blue-tinted service surfaces use the darker blue hover token for contrast.

This update changes color declarations only. Existing layout, typography and
animation declarations are retained.
