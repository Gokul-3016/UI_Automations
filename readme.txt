To initialize playwright project run command  - npm init playwright@latest
Check  the version after initializaation - npm playwright -v
Get playwright CLI commands  - npx playwright --help 

parallel execution tracked in config - fully parallel:true
defaultly test executes in headless mode 
runs test browser in UI  - npx playwright test --project=webkit   --headed 
To debug the test in UI(opens a playwright inspector window) - npx playwright test --project=webkit --debug
To record test (open 2 windows, browser and playwright inspector)- npx playwright codedgen 
To open specific browser in codegen - npx playwright codegen --browser firefox
To record and save file - npx playwright codegen --target javascript -o test-codegen-.js
TO set viewport screen resolution - npx playwright codegen --viewport-size=800,600
To emulate devices - npx playwright codegen --device="iphone 11"
To Emulate wesite coiolor scheme(if supports) - npx playwright codegen --color-scheme=dark


# Run all tests
npx playwright test

# Run a single test file
npx playwright test tests/todo-page.spec.ts

# Run a set of test files
npx playwright test tests/todo-page/ tests/landing-page/

# Run tests at a specific line
npx playwright test my-spec.ts:42

# Run tests by title
npx playwright test -g "add a todo item"

# Run tests in headed browsers
npx playwright test --headed

# Run tests for a specific project
npx playwright test --project=chromium

# Get help
npx playwright test --help

npx playwright --help
Usage: npx playwright [options] [command]

Options:
  -V, --version                          output the version number
  -h, --help                             display help for command

Commands:
  open [options] [url]                   open page in browser specified via -b, --browser
  codegen [options] [url]                open page and generate code for user actions
  install [options] [browser...]         ensure browsers necessary for this version of Playwright are installed
  uninstall [options]                    Removes browsers used by this installation of Playwright from the system (chromium, firefox,       
                                         webkit, ffmpeg). This does not include branded channels.
  install-deps [options] [browser...]    install dependencies necessary to run browsers (will ask for sudo permissions)
  cr [options] [url]                     open page in Chromium
  ff [options] [url]                     open page in Firefox
  wk [options] [url]                     open page in WebKit
  screenshot [options] <url> <filename>  capture a page screenshot
  pdf [options] <url> <filename>         save page as pdf
  show-trace [options] [trace]           show trace viewer
  trace                                  inspect trace files from the command line
  test [options] [test-filter...]        run tests with Playwright Test
  show-report [options] [report]         show HTML report
  merge-reports [options] [dir]          merge multiple blob reports (for sharded tests) into a single report
  clear-cache [options]                  clears build and test caches
  init-agents [options]                  Initialize repository agents
  help [command]                         display help for command

codegen Commands >npx playwright codegen --help           
Usage: npx playwright codegen [options] [url]

open page and generate code for user actions

Options:
  -o, --output <file name>             saves the generated script to a file
  --target <language>                  language to generate, one of javascript, playwright-test,  
                                       python, python-async, python-pytest, csharp, csharp-mstest,
                                       csharp-nunit, java, java-junit (default: "playwright-test")
  --test-id-attribute <attributeName>  use the specified attribute to generate data test ID       
                                       selectors
  -b, --browser <browserType>          browser to use, one of cr, chromium, ff, firefox, wk,      
                                       webkit (default: "chromium")
  --block-service-workers              block service workers
  --channel <channel>                  Chromium distribution channel, "chrome", "chrome-beta",    
                                       "msedge-dev", etc
  --color-scheme <scheme>              emulate preferred color scheme, "light" or "dark"
  --device <deviceName>                emulate device, for example  "iPhone 11"
  --geolocation <coordinates>          specify geolocation coordinates, for example
                                       "37.819722,-122.478611"
  --ignore-https-errors                ignore https errors
  --load-storage <filename>            load context storage state from the file, previously saved 
                                       with --save-storage
  --lang <language>                    specify language / locale, for example "en-GB"
  --proxy-server <proxy>               specify proxy server, for example "http://myproxy:3128" or 
                                       "socks5://myproxy:8080"
  --proxy-bypass <bypass>              comma-separated domains to bypass proxy, for example       
                                       ".com,chromium.org,.domain.com"
  --save-har <filename>                save HAR file with all network activity at the end
  --save-har-glob <glob pattern>       filter entries in the HAR by matching url against this glob
                                       pattern
  --save-storage <filename>            save context storage state at the end, for later use with  
                                       --load-storage
  --timezone <time zone>               time zone to emulate, for example "Europe/Rome"
  --timeout <timeout>                  timeout for Playwright actions in milliseconds, no timeout 
                                       by default
  --user-agent <ua string>             specify user agent string
  --user-data-dir <directory>          use the specified user data directory instead of a new     
                                       context
  --viewport-size <size>               specify browser viewport size in pixels, for example "1280,
                                       720"
  -h, --help                           display help for command

Examples:

  $ codegen
  $ codegen --target=python
  $ codegen -b webkit https://example.com


