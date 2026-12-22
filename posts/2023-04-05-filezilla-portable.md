# Filezilla "portable" 

or #howto use #filezilla without any installation.
<!--more-->

1. Download the latest #FileZilla Version (non-installer) [^1]
2. copy ./docs/fzdefaults.xml.example to ./fzdefaults.xml
3. set "Config Location" to "./"

```xml
<FileZilla3>
  <Settings>
    <Setting name="Config Location">./</Setting>
  </Settings>
</FileZilla3>
```

and you are ready to go with #FileZilla


[^1] https://filezilla-project.org/download.php?show_all=1
