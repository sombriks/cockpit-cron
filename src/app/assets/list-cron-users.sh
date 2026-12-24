#!/bin/sh
set -eu

passwd_entries=$(getent passwd)

printf '%s\n' "$passwd_entries" |
  while IFS=: read -r username _ uid _ _ _ _; do
    [ -n "$username" ] || continue

    crontab_content=$(crontab -u "$username" -l 2>/dev/null) || continue

    if printf '%s\n' "$crontab_content" | awk '
      /^[[:space:]]*($|#)/ { next }
      /^[[:space:]]*[A-Za-z_][A-Za-z0-9_]*=/ { next }
      { found = 1; exit }
      END { exit !found }
    '; then
      printf '%s\t%s\n' "$username" "$uid"
    fi
  done
