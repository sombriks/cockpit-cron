How Cron and Crontab Work in Linux

The crontab (cron table) is a configuration file used in Linux to
schedule the automatic execution of commands or scripts at specific dates
and times.

1. How Cron Works Under the Hood

• The Daemon (cron or crond): A background service that runs
continuously. Every minute, it wakes up, reads the configuration files,
and checks if any command is scheduled for that exact minute. If so, it
executes the command.
• User Crontab vs. System Crontab:
• User: Each user has their own crontab file (usually stored in
/var/spool/cron/crontabs/ or /var/spool/cron/). Scheduled commands
run with that specific user's permissions.
• System: Located at /etc/crontab and inside /etc/cron.d/,
/etc/cron.hourly/, /etc/cron.daily/, etc. It requires an extra field
to specify which user will execute the command (usually root).

2. Crontab Syntax

Each scheduled line in a user's crontab follows a strict structure of 5 time
fields followed by the command:

*  *  *  *  *  /path/to/command.sh

|  |  |  |  |
|  |  |  |  +-- Day of week (0 to 7, where 0 and 7 = Sunday)
|  |  |  +----- Month (1 to 12)
|  |  +-------- Day of month (1 to 31)
|  +----------- Hour (0 to 23)
+-------------- Minute (0 to 59)

Practical Examples:

• 30 14 * * * /usr/bin/backup.sh -> Runs every day at 14:30.
• */15 * * * * /usr/bin/check.py -> Runs every 15 minutes.
• 0 8 * * 1-5 /usr/bin/report.sh -> Runs at 08:00, Monday (1) to Friday (5).
• @reboot /usr/bin/startup.sh -> Runs once when the system boots up.

3. Essential Commands

Crontab management should never be done by editing files in /var/spool
directly. Instead, use the crontab CLI utility:

• crontab -l -> Lists the scheduled jobs for the current user.
• crontab -e -> Opens the default text editor to edit the crontab and
validates its syntax upon saving.
• crontab -r -> Removes all scheduled jobs for the current user.
• crontab -u username -l -> Allows root to list (or edit with -e) the
crontab of another specific user.

4. Service Detection (systemd)

The systemd service name varies depending on the Linux distribution:
• Debian, Ubuntu, Linux Mint: cron
• RHEL, Fedora, CentOS, AlmaLinux, Rocky, Arch: crond
To check if the service is active regardless of the distribution:
bash
systemctl is-active cron crond
Use o código com cuidado.

5. Implementation Notes for Cockpit

• Safe Read and Write: Capture existing rules via crontab -l, parse
the fields for the UI, and inject updates via crontab - (reading from
stdin). Always ensure a trailing newline (\n) at the end of the
input, otherwise crontab will reject it.
• Environment Variables: cron runs in a minimal environment (usually
PATH=/usr/bin:/bin). Support top-level variables like PATH or MAILTO
and encourage using absolute paths for commands.
• Execution Logs: Job output and failures can be inspected via systemd
journals (journalctl -u cron or journalctl -u crond) or /var/log/syslog.
