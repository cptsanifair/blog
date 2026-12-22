# Podman and Secrets - an Odyssey

We all deal with sensitive information when working with computer systems. Sysadmins move SSH keys around and web developers need to worry about API tokens. The problem with sensitive information is that it's sensitive, meaning that it could cause a security disaster if it were to somehow fall into the wrong hands. Containers are no exception to this issue—users need to utilize sensitive information inside containers while also needing to keep the sensitive information safe. [1]<!--more-->

You can create secrets in an easy way.
```compose
$ echo "secretdata" > secretfile.txt
$ podman secret create secretname secretfile.txt
e17465c9772b38f336fc4cbac
```

You can use the created secret easily, too.
```compose
$ podman run --secret secretname --name foo alpine cat /run/secrets/secretname secretdata
```

Currently there are only 2 ways to use these secrets.

1. From a local environment variable to the container, as a file
2. From the secret manager to the container, as a file

There is no nice way to get the secret directly into your container environment.

So far, so good.

## Another way to create
is to read from stdin with ```read -s SECRET```.
This way you leave no traces in the bash history.
```
$ read -s SECRET && echo -n $SECRET | podman secret create --replace MYSECRET - && unset SECRET 
```

## Another way to inject
is possible with Compose's 'command' or 'entrypoint' directive.
```
services:
  myservice:
...
  command: bash -c 'declare -x MYSECRET=$(cat /run/secrets/MYSECRET) && ./start-up.sh'
  secrets:
      - MYSECRET
...
secrets:
  MYSECRET:
    external: true
```

## How it works
After entering the secret via read, it is echoed without a newline (-n) and passed to ```podman secret create --replace MYSECRET -```. This (--replace existing key) creates the key from stdin (-) you want to use in your compose.

In the compose file, the initial command is replaced by the import of the key, followed by the start command.

You can get the command / entrypoint by using
```docker inspect RUNNING_CONTAINER_NAME  --format='ENTRYPOINT: {{.Config.Entrypoint}} CMD: {{.Config.Cmd}}'``` and append them to the "new"
command / entrypoint line.

The secret injection uses bash to declare the content of your secret file as an environment variable with the name you like.

That's it!


[1] https://www.redhat.com/en/blog/new-podman-secrets-command
