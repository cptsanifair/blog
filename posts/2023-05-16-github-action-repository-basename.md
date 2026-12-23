# GitHub Action: repository basename
<!--updated 2026-12-22-->

#GitHub #actions help you to #automate processes (CI/CD).

In my example I need the #basename of a #repository.
<!--more-->
As you know, actions are saved in your repository under the path:
`.github/workflows/workflow.yaml`

```yaml
        #get Repository basename, use with ${{ env.REPO_NAME }}
      - name: get Repository name
        run: |
          echo "REPO_NAME=$(basename ${{ github.repository }})" >> $GITHUB_ENV


        # echo target repository basename
      - name: fetch translations
        run: 
          echo ${{ env.REPO_NAME }}
```


I found this working solution on Stack Overflow [1].


[1] https://stackoverflow.com/a/71799882
