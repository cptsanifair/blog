# FileZilla "portable"

Or: #howto use #FileZilla without any installation.
<!--more-->

1. Download the latest #FileZilla version (non-installer) [^1]
2. Copy ./docs/fzdefaults.xml.example to ./fzdefaults.xml
3. Set "Config Location" to "./"

```xml
<FileZilla3>
  <Settings>
    <Setting name="Config Location">./</Setting>
  </Settings>
</FileZilla3>
```

And you are ready to go with #FileZilla.


[^1] https://filezilla-project.org/download.php?show_all=1
