# Sieve Mail Filter - filter to folder

Following my earlier post, [Sieve Mail Filter (and how to have fun)](?posts=2023-05-11-sieve-mailfiler-and-how-to-have-fun), today I'll show a #Sieve snippet to filter mails from whole domains or single senders into a folder. <!--more-->


1. Split the domain of the email address and join its parts with a minus (-)
```
#set Domain
if envelope :domain :matches "from" "*.*" {
  set :lower "domain" "${1}-${2}";
}
```
With this information we are able to keep the domain for later use.

2. Split the local part and replace dots (.) with a minus (-)
```
#set from, replace . with -
if envelope :localpart :matches "from" "*.*.*" {
  set :lower "localuser" "${1}-${2}-${3}";
}
elsif envelope :localpart :matches "from" "*.*" {
  set :lower "localuser" "${1}-${2}";
}
elsif envelope :localpart :matches "from" "*" {
  set :lower "localuser" "${1}";
}
```
With this we have the local part.

3. At last we try to find the right folder to put the email in
```
# domain in INBOX
if mailboxexists "INBOX.${domain}" {
  fileinto "INBOX.${domain}";
  stop;
}
# E-Mail in INBOX
if mailboxexists "INBOX.${localuser}+${domain}" {
  fileinto "INBOX.${localuser}+${domain}";
  stop;
}
```
Note: a plus sign (+) is used instead of the at sign (@) in the folder structure.

In this example, all incoming mails are sorted into a folder if INBOX contains one for the domain or the full sender address.

Have fun ;)
