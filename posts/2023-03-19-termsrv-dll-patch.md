# termsrv.dll Patch
<!--updated 2026-12-22-->

This is a guide on how to enable multiple user logons over the Remote Desktop Protocol (RDP) for the Windows Terminal Service.
<!--more-->

# Steps:
1. [Prepare](#prepare)
2. [Backup](#backup)
3. [Stop Terminal Service](#stop-terminal-service)
4. [Ownership and Rights](#ownership-and-rights)
5. [Patch](#patch)
6. [Revert Ownership and Rights](#revert-ownership-and-rights)
7. [Start Terminal Service](#start-terminal-service)
8. [When you fail](#when-you-fail)

[No backup?](#no-backup)

# Prepare

### You need:
- Your OS version (Windows 10 x64 Professional)
- The version of %windir%\System32\termsrv.dll
  -> Settings -> Details -> Version (10.0.19041.2673)
- A hex editor (maybe HxD [^1] or ImHex [^2])
- Hex replacements (for your specific termsrv.dll version)
  - Search   39 81 3C 06 00 00 0F 84 85 45 01 00
  - Replace B8 00 01 00 00 89 81 38 06 00 00 90
  - Offset    1E6A5
- CMD with admin rights

[^1] https://mh-nexus.de/en/hxd/
[^2] https://github.com/WerWolv/ImHex

# Backup
Before you begin, make a backup.
```CMD
> xcopy %windir%\System32\termsrv.dll %windir%\System32\termsrv.dll.backup /V /H /K /X /O /Y
```
> /V: Verifies each file as it is written to the destination
/H: Copies files with hidden and system file attributes
/K: Copies files and retains the read-only attribute if present on the source
/X: Copies file audit settings and SACL information (implies /o)
/O: Copies file ownership and DACL information
/Y: Suppresses prompting to confirm that you want to overwrite existing files
* copying as a file [^2]
More about xcopy on microsoft.com [^1]

[^1] https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/xcopy
[^2] https://ss64.com/nt/xcopy.html

# Stop Terminal Service
First try to stop the Terminal Service normally (net stop xxx). Sometimes you need to kill it.
```CMD
> net stop termservice
(yes/no)?: yes
failed to stop Remote Desktop Service
```
If the normal stop fails, kill the service [^1]
``` CMD
>tasklist /svc | findstr /C:TermService
svchost.exe                   1664 TermService

> taskkill /F /PID 1664
Process killed

> net stop termservice
```
[^1] https://www.windows-commandline.com/start-terminal-services-command-line/

# Ownership and Rights
We need to change the file owner to the Administrators group and grant your user full rights.
```cmd
> takeown /F %windir%\System32\termsrv.dll /A
> icacls %windir%\System32\termsrv.dll /grant <Username>:F
```
> takeown
/F: Specifies the file name or directory name pattern
/A: Gives ownership to the Administrators group instead of the current user
More about takeown on microsoft.com [^1]

> icacls
/grant: Grants specified user access rights. Permissions replace previously granted explicit permissions.
More about icacls on microsoft.com [^2]

[^1] https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/takeown
[^2] https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls

# Patch
Open termsrv.dll in your hex editor with admin rights and use search and replace for hex values.

Search   `39 81 3C 06 00 00 0F 84 85 45 01 00`
Replace `B8 00 01 00 00 89 81 38 06 00 00 90`
(Offset   `1E6A5`, where the replacement should be found)

Save the file.

# Revert Ownership and Rights
You should set your user's permission back to RX (Read - eXecute)
```CMD
 icacls %windir%\System32\termsrv.dll /grant <Username>:RX
```
and after that set the owner back, too.

Open the file properties -> (Tab) Security -> (Button) Advanced -> Owner (Link) Change

The new and old owner is "NT Service\TrustedInstaller". Confirm with OK and close the dialogue windows.

# Start Terminal Service
If you did everything right and made no mistakes, you can run the Terminal Service again with:
```cmd
net start termservice
``` 

# First connect
Connect to 127.0.0.2 instead of localhost or anything else to reach your PC on the loopback interface.

# When you fail
Boot in safe mode, delete the termsrv.dll and use the backup instead.


# No Backup
No mercy!


Good luck, survivor!
