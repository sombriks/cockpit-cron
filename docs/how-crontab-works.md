# How Cron and Crontab Work in Linux

Cron is a service that runs commands on a schedule. A crontab (cron table) is
the configuration used to define those schedules and commands.

## How Cron Runs Jobs

The cron daemon runs in the background and checks scheduled entries every
minute. Its service is commonly named `cron` or `crond`, depending on the
Linux distribution.

### User crontabs

Each user can have a personal crontab. Commands in that crontab run with that
user's permissions. Use the `crontab` command to manage it; do not edit files
under `/var/spool/cron` directly.

### System cron configuration

`/etc/crontab` and files under `/etc/cron.d/` use a system-crontab format. It
has an extra field naming the user that runs each command.

Directories such as `/etc/cron.hourly/` and `/etc/cron.daily/` contain scripts
that are run by `run-parts`. They are not crontab files and do not use the
same entry format.

## Crontab Syntax

### User crontab entries

A user crontab entry has five schedule fields followed by a command:

```text
*  *  *  *  *  /path/to/command.sh
│  │  │  │  └── Day of week (0–7; 0 and 7 are Sunday)
│  │  │  └───── Month (1–12)
│  │  └──────── Day of month (1–31)
│  └─────────── Hour (0–23)
└────────────── Minute (0–59)
```

System crontab entries have a username between the schedule and the command:

```text
minute hour day-of-month month day-of-week username command
```

### Values within a schedule field

Each schedule field accepts a value, or a combination of values using these
operators:

| Form | Meaning | Example in the minute field |
| --- | --- | --- |
| `*` | Every allowed value | `*` means every minute |
| `n` | One fixed value | `5` means at minute 5 |
| `a,b,c` | A list of values | `1,3,5` means minutes 1, 3, and 5 |
| `a-b` | An inclusive range | `1-5` means minutes 1 through 5 |
| `*/n` | Every `n`th value across the field | `*/2` means every other minute |
| `a-b/n` | Every `n`th value within a range | `1-10/2` means 1, 3, 5, 7, and 9 |

Lists can combine fixed values, ranges, and steps. For example, `1,5-9,*/20`
selects minute 1, minutes 5 through 9, and every 20th minute.

The operators apply within the field they appear in. For example,
`*/2 * * * *` runs every two minutes, while `0 */2 * * *` runs at minute 0
every two hours.

Month and day-of-week fields may also accept three-letter names, such as `JAN`
or `MON`. Name support and extensions can vary between cron implementations.

When both day-of-month and day-of-week are restricted (neither is `*`), many
cron implementations run the command when either field matches. Check the
target daemon's manual for its exact behavior.

### Special schedule nicknames

Nicknames beginning with `@` replace all five schedule fields:

| Nickname | Meaning |
| --- | --- |
| `@reboot` | Run once when the cron daemon starts |
| `@yearly`, `@annually` | Run once a year |
| `@monthly` | Run once a month |
| `@weekly` | Run once a week |
| `@daily`, `@midnight` | Run once a day |
| `@hourly` | Run once an hour |

For example:

```cron
@reboot /usr/bin/startup.sh
```

### Practical examples

```cron
30 14 * * * /usr/bin/backup.sh
*/15 * * * * /usr/bin/check.py
0 8 * * 1-5 /usr/bin/report.sh
```

These run every day at 14:30, every 15 minutes, and at 08:00 on weekdays,
respectively.

### Comments and environment settings

Crontabs can contain blank lines, full-line comments, and environment variable
assignments in addition to scheduled commands. An assignment such as
`PATH=/usr/local/bin:/usr/bin:/bin` affects commands below it in that crontab.
Preserve these lines when updating a user's crontab.

An unescaped `%` in a command has special cron behavior: cron converts it to a
newline, and text after the first `%` is sent to the command's standard input.
Use `\%` for a literal percent sign.

## Essential Commands

```sh
crontab -l                 # List the current user's crontab
crontab -e                 # Edit and validate the current user's crontab
crontab -r                 # Remove the current user's entire crontab
crontab -u username -l     # List another user's crontab (requires privilege)
```

To install a complete crontab from standard input, use `crontab -`. Include a
trailing newline in the input.

## Service Detection with systemd

The service name varies by distribution. Debian, Ubuntu, and Linux Mint
commonly use `cron`; RHEL, Fedora, CentOS, AlmaLinux, Rocky Linux, and Arch
commonly use `crond`.

```sh
systemctl is-active cron crond
```

## Implementation Notes for Cockpit

- Read a user's complete crontab with `crontab -l` or, with administrative
  privileges, `crontab -u username -l`.
- Preserve comments, blank lines, environment assignments, and entries the UI
  does not understand when updating the crontab.
- Cron jobs run in a minimal environment. Support assignments such as `PATH`
  and `MAILTO`, and encourage absolute paths in commands.
- Job output and failures may be available through the system journal
  (`journalctl -u cron` or `journalctl -u crond`) or `/var/log/syslog`,
  depending on the distribution's logging configuration.

## References

- [crontab(1), Debian](https://manpages.debian.org/bookworm/cron/crontab.1.en.html)
- [crontab(5), Debian](https://manpages.debian.org/bookworm/cron/crontab.5)
