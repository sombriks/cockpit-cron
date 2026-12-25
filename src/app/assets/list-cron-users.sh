#!/bin/sh
set -eu

passwd_entries=$(getent passwd)

printf '%s\n' "$passwd_entries" |
  while IFS=: read -r username _ uid _ _ _ _; do
    [ -n "$username" ] || continue

    has_cron_jobs=0
    if crontab_content=$(crontab -u "$username" -l 2>/dev/null); then
      if printf '%s\n' "$crontab_content" | awk '
      function numeric_field(value) {
        return value ~ /^[0-9*\/,-]+$/
      }

      function named_field(value) {
        return value ~ /^[A-Za-z0-9*\/,-]+$/
      }

      {
        line = $0
        sub(/^[[:space:]]+/, "", line)

        if (line == "") next

        if (substr(line, 1, 1) == "#") {
          sub(/^#[[:space:]]*/, "", line)
        }

        if (line == "") next
        if (line ~ /^[A-Za-z_][A-Za-z0-9_]*=/) next
        if (line ~ /^@(reboot|yearly|annually|monthly|weekly|daily|midnight|hourly)[[:space:]]+[^[:space:]]/) {
          found = 1
          exit
        }

        field_count = split(line, fields, /[[:space:]]+/)
        if (field_count >= 6 && numeric_field(fields[1]) && numeric_field(fields[2]) && numeric_field(fields[3]) && named_field(fields[4]) && named_field(fields[5])) {
          found = 1
          exit
        }
      }
      END { exit !found }
      '; then
        has_cron_jobs=1
      fi
    fi

    printf '%s\t%s\t%s\n' "$username" "$uid" "$has_cron_jobs"
  done
