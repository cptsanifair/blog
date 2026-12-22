# Bitwarden, SSH Keys and Agent on macOS

For a long time I was looking for a #passwordmanager that synchronises my passwords, passkeys and SSH keys.
When I started with #Bitwarden, I was happy that it synchronised my passwords. Later my passkeys, too.

But since 2025.1.2 #Bitwarden can manage SSH keys and provide an SSH agent, too.<!--more-->

On macOS you need to configure which SSH agent is used.
Bitwarden provides the information in its excellent [documentation](https://bitwarden.com/help/ssh-agent/#configure-bitwarden-ssh-agent).

Long story short, for the App Store version of Bitwarden:

Add the following line to your .xxxrc or .xxxprofile file to link to the Bitwarden SSH agent, and reopen your command line.

```bash
export SSH_AUTH_SOCK=~/Library/Containers/com.bitwarden.desktop/Data/.bitwarden-ssh-agent.sock
```

After that, and with the function enabled in Bitwarden, you can use Bitwarden's SSH agent with your synchronised keys.

That's it!
