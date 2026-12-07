# Week 03

Exercise 3-05 – MariaDB
I installed MariaDB 13.0 on my Windows computer. At first, I was a bit confused because I could not find an application to open after the installation. I learned that MariaDB runs as a service in the background.
When I tried to log in through PowerShell, the terminal did not recognize the MariaDB command. I solved this problem by adding the MariaDB bin folder to the Windows PATH environment variable. After that, I was able to log in as root using the command mariadb -u root -p.
