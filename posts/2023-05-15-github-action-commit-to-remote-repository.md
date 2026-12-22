# GitHub Action: commit to a remote repository

#GitHub #actions help you to #automate processes (CI/CD).

In my example I tried to check out source code, scan for strings, append the strings found to a file and commit the changes to a separate repository.
<!--more-->

As you know, actions are saved in your repository under the path:
`.github/workflows/workflow.yaml`

```yaml
steps:
        # check out source repository
      - name: checkout source repository (this)
        uses: actions/checkout@v3

        # check out target repository
      - name: checkout target
        uses: actions/checkout@v3
        with: 
          repository: example/target
          ssh-key: ${{ secrets.DEPLOY_SECRET }}

        # do your thing...
      - name: do things
        run: modify files in target...

      # commit to target repository
      - name: commit changes
        uses: stefanzweifel/git-auto-commit-action@v4
        with:
          repository: example/target
```

Explanation:

1. The first checkout runs with "example/source"
2. The second checkout runs with "example/target", using "with":
    - repository to check out another repo
    - ssh-key for authentication (deploy key for the target)
3. Commit changes, if there are any

Good luck!
