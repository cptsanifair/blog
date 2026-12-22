# It's implemented!11

In May I began to work on a project in which I want to use #Crowdin for translations. And I tried to make displaying the translation progress easy as fuck.

Crowdin offers badges per language, but they used <!--more-->an indexed #JSON #array. The JSONPath query of the #badge selects a specific, hardcoded index. If the index changes, you are fucked.

So I came up with a working JSONPath query and suggested that #Crowdin implement it. And they did!


### Old style
Before the solution was implemented, the query for languages looked like this:
```json
$.progress.(n).data.translationProgress
$.progress.(n).data.approvalProgress
```

### New style
The new JSONPath query is:
```json
$.progress[?(@.data.languageId==%27%bs%27%)].data.translationProgress
$.progress[?(@.data.languageId==%27%bs%27%)].data.approvalProgress
```

Please note that you need to escape the ' character as %27% to get it working.



I hope you enjoy the new "feature"!

