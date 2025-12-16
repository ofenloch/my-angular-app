# Set Up An Angular App from Scratch

## Install Angular CLI

First we create a folder for our app:

    cd ~/workspaces/nodejs

    mkdir my-angular-app

    cd my-angular-app

User `nodejs --version` to check which version of nodejs you have on your system

```bash
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ nodejs --version
v18.19.1
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$
```

With nodejs 18.9.1 we can only use Angular 19.2.x or older. See this [Version compatibility](https://angular.dev/reference/versions) table.

npm install @angular/cli@19

Folder *~/workspaces/nodejs/my-angular-app* now has a folder *node_module* with all the required packages installed.
In the *./bin/* folder we find the command line tool `ng` which we use to check the version of the installed @angular/cli with `./node_modules/.bin/ng --version`

```bash
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ ./node_modules/.bin/ng --version
19.2.19
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$
```

Another handy command is `./node_modules/.bin/ng --help`:

```bash
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ ./node_modules/.bin/ng --help
ng

Commands:
  ng add <collection>            Adds support for an external library to your project.
  ng analytics                   Configures the gathering of Angular CLI usage metrics.
  ng build [project]             Compiles an Angular application or library into an output directory named dist/ at the given output path.                                                                                                                                                                                                                                                                                                                                                  [aliases: b]
  ng cache                       Configure persistent disk cache and retrieve cache statistics.
  ng completion                  Set up Angular CLI autocompletion for your terminal.
  ng config [json-path] [value]  Retrieves or sets Angular configuration values in the angular.json file for the workspace.
  ng deploy [project]            Invokes the deploy builder for a specified project or for the default project in the workspace.
  ng e2e [project]               Builds and serves an Angular application, then runs end-to-end tests.                                                                                                                                                                                                                                                                                                                                                                                      [aliases: e]
  ng extract-i18n [project]      Extracts i18n messages from source code.
  ng generate                    Generates and/or modifies files based on a schematic.                                                                                                                                                                                                                                                                                                                                                                                                      [aliases: g]
  ng lint [project]              Runs linting tools on Angular application code in a given project folder.
  ng new [name]                  Creates a new Angular workspace.                                                                                                                                                                                                                                                                                                                                                                                                                           [aliases: n]
  ng run <target>                Runs an Architect target with an optional custom builder configuration defined in your project.
  ng serve [project]             Builds and serves your application, rebuilding on file changes.                                                                                                                                                                                                                                                                                                                                                                                       [aliases: dev, s]
  ng test [project]              Runs unit tests in a project.                                                                                                                                                                                                                                                                                                                                                                                                                              [aliases: t]
  ng update [packages..]         Updates your workspace and its dependencies. See https://update.angular.dev/.
  ng version                     Outputs Angular CLI version.                                                                                                                                                                                                                                                                                                                                                                                                                               [aliases: v]

Options:
  --help     Shows a help message for this command in the console.                                                                                                                                                                                                                                                                                                                                                                                                                             [boolean]
  --version  Show Angular CLI version.                                                                                                                                                                                                                                                                                                                                                                                                                                                         [boolean]

For more information, see https://angular.dev/cli/.
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$
```


Configure your SCM, e.g. wit Git

```bash
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ git init
Initialized empty Git repository in /home/ofenloch/workspaces/nodejs/my-angular-app/.git/
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ git add README.md package*.json
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ git commit -a -m"initial commit"
[master (root-commit) b4ed572] initial commit
 3 files changed, 3191 insertions(+)
 create mode 100644 README.md
 create mode 100644 package-lock.json
 create mode 100644 package.json
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ echo "node_modules/" > .gitignore
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ git add .gitignore
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ git commit .gitignore -m"add folder node_modules to Git's ignore list"
[master dcae2f5] add folder node_modules to Git's ignore list
 1 file changed, 1 insertion(+)
 create mode 100644 .gitignore
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ git status
On branch master
nothing to commit, working tree clean
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$
```

You should add the files *README.md*, *package.json*, and *package-lock.json*. Folder *node_modules* should be ignored by the SCM.

## Create The App With Angular CLI

Now it is time to create the app with `ng new my-angular-app`. Enter `./node_modules/.bin/ng new my-angular-app` at the command line and answer all questions with the default answers by hitting the neter key:

```bash
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ ./node_modules/.bin/ng new my-angular-app
 
Would you like to share pseudonymous usage data about this project with the Angular Team
at Google under Google's Privacy Policy at https://policies.google.com/privacy. For more
details and how to change this setting, see https://angular.dev/cli/analytics.

   No
Global setting: disabled
Local setting: No local workspace configuration file.
Effective status: disabled
✔ Which stylesheet format would you like to use? CSS             [ https://developer.mozilla.org/docs/Web/CSS                     ]
✔ Do you want to enable Server-Side Rendering (SSR) and Static Site Generation (SSG/Prerendering)? No
CREATE my-angular-app/README.md (1476 bytes)
CREATE my-angular-app/.editorconfig (314 bytes)
CREATE my-angular-app/.gitignore (587 bytes)
CREATE my-angular-app/angular.json (2622 bytes)
CREATE my-angular-app/package.json (1009 bytes)
CREATE my-angular-app/tsconfig.json (915 bytes)
CREATE my-angular-app/tsconfig.app.json (424 bytes)
CREATE my-angular-app/tsconfig.spec.json (434 bytes)
CREATE my-angular-app/.vscode/extensions.json (130 bytes)
CREATE my-angular-app/.vscode/launch.json (470 bytes)
CREATE my-angular-app/.vscode/tasks.json (938 bytes)
CREATE my-angular-app/src/main.ts (250 bytes)
CREATE my-angular-app/src/index.html (298 bytes)
CREATE my-angular-app/src/styles.css (80 bytes)
CREATE my-angular-app/src/app/app.component.css (0 bytes)
CREATE my-angular-app/src/app/app.component.html (19903 bytes)
CREATE my-angular-app/src/app/app.component.spec.ts (940 bytes)
CREATE my-angular-app/src/app/app.component.ts (290 bytes)
CREATE my-angular-app/src/app/app.config.ts (310 bytes)
CREATE my-angular-app/src/app/app.routes.ts (77 bytes)
CREATE my-angular-app/public/favicon.ico (15086 bytes)
✔ Packages installed successfully.
    Directory is already under version control. Skipping initialization of git.
ofenloch@c43cd28f8bb5:~/workspaces/nodejs/my-angular-app$ ./node_modules/.bin/ng new my-angular-app
```

This creates folder *my-angular-app/* in your project's root folder.

I prefer to rename the new folder with the Angular app to *screens* (with `mvmy-angular-app/ screens/`), but you can 
choose any name you like for it. Add the folder to your SCM (e.g. `git add screens` and `git commit screens -m"add new Angular app"`).

Usually you can start the app by executing `npm start` or `ng serve` (or in this case `./node_modules/.bin/ng serve` if the PATH doesn't include the binary folder with the Angular CLI).
However, due to my special system configuration, I have to start the app with `./node_modules/.bin/ng serve --host 0.0.0.0 --port 4200` so I can open it in my browser at [http://localhost:4200/](http://localhost:4200/). Your browser sholud show something like this

![The Basic Angular App](basic-angular-app.png)
